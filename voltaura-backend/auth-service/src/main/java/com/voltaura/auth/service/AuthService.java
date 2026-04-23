package com.voltaura.auth.service;

import com.voltaura.auth.dto.*;
import com.voltaura.auth.entity.*;
import com.voltaura.auth.repository.*;
import com.voltaura.auth.security.JwtTokenProvider;
import com.voltaura.common.exception.ResourceNotFoundException;
import com.voltaura.common.exception.UnauthorizedException;
import com.voltaura.common.kafka.KafkaEvent;
import com.voltaura.common.kafka.KafkaTopics;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final EmployeeRepository employeeRepo;
    private final RoleRepository roleRepo;
    private final DeviceRepository deviceRepo;
    private final AuditLogRepository auditRepo;
    private final JwtTokenProvider jwtProvider;
    private final PasswordEncoder passwordEncoder;
    private final StringRedisTemplate redis;
    private final KafkaTemplate<String, Object> kafkaTemplate;

    @Value("${security.max-failed-attempts:5}")
    private int maxFailedAttempts;

    @Value("${security.lockout-minutes:15}")
    private long lockoutMinutes;

    @Value("${jwt.access-token-expiry-minutes:15}")
    private long accessTokenExpiryMinutes;

    @Value("${jwt.refresh-token-expiry-days:7}")
    private long refreshTokenExpiryDays;

    @Transactional
    public AuthResponse login(LoginRequest request) {
        Employee employee = employeeRepo.findByEmail(request.email())
                .orElseThrow(() -> new UnauthorizedException("Invalid credentials"));

        // Check lockout
        if (employee.isLocked()) {
            throw new UnauthorizedException("Account locked. Try again after " + employee.getLockedUntil());
        }

        // Check Redis lockout counter
        String lockKey = "login:fail:" + employee.getId();
        String failCount = redis.opsForValue().get(lockKey);
        if (failCount != null && Integer.parseInt(failCount) >= maxFailedAttempts) {
            employee.setLockedUntil(Instant.now().plus(Duration.ofMinutes(lockoutMinutes)));
            employeeRepo.save(employee);
            throw new UnauthorizedException("Too many failed attempts. Account locked for " + lockoutMinutes + " minutes.");
        }

        if (!passwordEncoder.matches(request.password(), employee.getPasswordHash())) {
            redis.opsForValue().increment(lockKey);
            redis.expire(lockKey, Duration.ofMinutes(lockoutMinutes));
            auditRepo.save(AuditLog.builder()
                    .employeeId(employee.getId())
                    .action("LOGIN_FAILED")
                    .build());
            throw new UnauthorizedException("Invalid credentials");
        }

        // Clear fail counter on success
        redis.delete(lockKey);

        List<String> roles = employee.getRoles().stream().map(Role::getName).toList();
        String accessToken = jwtProvider.generateAccessToken(employee.getId(), employee.getEmail(), roles, employee.getCompanyId());

        // Refresh token stored in Redis
        String refreshToken = UUID.randomUUID().toString();
        redis.opsForValue().set(
                "refresh:" + employee.getId(),
                refreshToken,
                Duration.ofDays(refreshTokenExpiryDays)
        );

        auditRepo.save(AuditLog.builder()
                .employeeId(employee.getId())
                .action("LOGIN_SUCCESS")
                .build());

        kafkaTemplate.send(KafkaTopics.EMPLOYEE_EVENTS,
                KafkaEvent.of("auth.login.success", Map.of("employeeId", employee.getId()), UUID.randomUUID().toString()));

        return AuthResponse.of(accessToken, refreshToken, accessTokenExpiryMinutes * 60,
                employee.getId(), employee.getEmail(),
                employee.getFirstName() + " " + employee.getLastName(), roles);
    }

    @Transactional
    public AuthResponse refresh(String refreshToken, UUID employeeId) {
        String stored = redis.opsForValue().get("refresh:" + employeeId);
        if (stored == null || !stored.equals(refreshToken)) {
            throw new UnauthorizedException("Invalid or expired refresh token");
        }

        Employee employee = employeeRepo.findById(employeeId)
                .orElseThrow(() -> new UnauthorizedException("Employee not found"));

        List<String> roles = employee.getRoles().stream().map(Role::getName).toList();
        String newAccessToken = jwtProvider.generateAccessToken(employee.getId(), employee.getEmail(), roles, employee.getCompanyId());

        // Rotate refresh token
        String newRefreshToken = UUID.randomUUID().toString();
        redis.opsForValue().set("refresh:" + employeeId, newRefreshToken, Duration.ofDays(refreshTokenExpiryDays));

        return AuthResponse.of(newAccessToken, newRefreshToken, accessTokenExpiryMinutes * 60,
                employee.getId(), employee.getEmail(),
                employee.getFirstName() + " " + employee.getLastName(), roles);
    }

    public void logout(UUID employeeId) {
        redis.delete("refresh:" + employeeId);
        auditRepo.save(AuditLog.builder().employeeId(employeeId).action("LOGOUT").build());
    }

    @Transactional
    public EmployeeDto createEmployee(CreateEmployeeRequest request) {
        if (employeeRepo.existsByEmail(request.email())) {
            throw new IllegalArgumentException("Email already registered: " + request.email());
        }

        Set<Role> roles = Optional.ofNullable(request.roles())
                .orElse(Set.of("ROLE_EMPLOYEE"))
                .stream()
                .map(name -> roleRepo.findByName(name)
                        .orElseThrow(() -> new ResourceNotFoundException("Role not found: " + name)))
                .collect(Collectors.toSet());

        Employee employee = Employee.builder()
                .email(request.email())
                .passwordHash(passwordEncoder.encode(request.password()))
                .firstName(request.firstName())
                .lastName(request.lastName())
                .phone(request.phone())
                .department(request.department())
                .companyId(request.companyId())
                .roles(roles)
                .build();

        employee = employeeRepo.save(employee);
        kafkaTemplate.send(KafkaTopics.EMPLOYEE_EVENTS,
                KafkaEvent.of("employee.created", Map.of("employeeId", employee.getId()), UUID.randomUUID().toString()));
        return toDto(employee);
    }

    public Page<EmployeeDto> listEmployees(Pageable pageable) {
        return employeeRepo.findAllByDeletedFalse(pageable).map(this::toDto);
    }

    public EmployeeDto getEmployee(UUID id) {
        return employeeRepo.findById(id).map(this::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", id));
    }

    @Transactional
    public void deleteEmployee(UUID id) {
        Employee e = employeeRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", id));
        e.setDeleted(true);
        e.setActive(false);
        employeeRepo.save(e);
        kafkaTemplate.send(KafkaTopics.EMPLOYEE_EVENTS,
                KafkaEvent.of("employee.deactivated", Map.of("employeeId", id), UUID.randomUUID().toString()));
    }

    private EmployeeDto toDto(Employee e) {
        return new EmployeeDto(
                e.getId(), e.getEmail(), e.getFirstName(), e.getLastName(),
                e.getPhone(), e.getDepartment(), e.getCompanyId(), e.isActive(),
                e.getRoles().stream().map(Role::getName).toList(),
                e.getCreatedAt()
        );
    }
}

package com.voltaura.auth.controller;

import com.voltaura.auth.dto.*;
import com.voltaura.auth.repository.AuditLogRepository;
import com.voltaura.auth.service.AuthService;
import com.voltaura.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/employees")
@RequiredArgsConstructor
@Tag(name = "Employee Management")
public class EmployeeController {

    private final AuthService authService;
    private final AuditLogRepository auditLogRepo;

    @GetMapping
    @PreAuthorize("hasAnyRole('SUPERADMIN','COMPANY_ADMIN','HR_MANAGER')")
    public ResponseEntity<ApiResponse<?>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(ApiResponse.paged(authService.listEmployees(
                PageRequest.of(page, size, Sort.by("createdAt").descending()))));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('SUPERADMIN','COMPANY_ADMIN')")
    public ResponseEntity<ApiResponse<EmployeeDto>> create(@Valid @RequestBody CreateEmployeeRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(authService.createEmployee(request)));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('SUPERADMIN','COMPANY_ADMIN','HR_MANAGER')")
    public ResponseEntity<ApiResponse<EmployeeDto>> get(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(authService.getEmployee(id)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('SUPERADMIN','COMPANY_ADMIN')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable UUID id) {
        authService.deleteEmployee(id);
        return ResponseEntity.ok(ApiResponse.ok("Employee deactivated", null));
    }

    @GetMapping("/{id}/audit")
    @PreAuthorize("hasAnyRole('SUPERADMIN','COMPANY_ADMIN','HR_MANAGER')")
    public ResponseEntity<?> audit(
            @PathVariable UUID id,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(ApiResponse.paged(auditLogRepo.findByEmployeeIdOrderByCreatedAtDesc(
                id, PageRequest.of(page, size))));
    }
}

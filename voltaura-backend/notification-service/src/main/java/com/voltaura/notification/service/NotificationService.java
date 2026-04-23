package com.voltaura.notification.service;

import com.voltaura.notification.dto.SendNotificationRequest;
import com.voltaura.notification.entity.NotificationLog;
import com.voltaura.notification.repository.NotificationLogRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {

    private final NotificationLogRepository logRepo;
    private final EmailService emailService;
    private final SmsService smsService;

    @Transactional
    public NotificationLog send(SendNotificationRequest request) {
        NotificationLog logEntry = NotificationLog.builder()
                .companyId(request.companyId())
                .channel(request.channel())
                .recipient(request.targetType() != null ? request.targetType() : "BROADCAST")
                .subject(request.subject())
                .body(request.body())
                .status("SENDING")
                .build();

        logEntry = logRepo.save(logEntry);

        try {
            boolean sent = switch (request.channel().toUpperCase()) {
                case "EMAIL" -> emailService.sendEmail(
                        "noreply@voltaura.io",
                        request.subject() != null ? request.subject() : "VoltAura Notification",
                        request.body());
                case "SMS" -> smsService.sendSms(request.body());
                default -> {
                    log.info("[PUSH] Broadcast to company {}: {}", request.companyId(), request.body());
                    yield true; // FCM push would be integrated here
                }
            };

            logEntry.setStatus(sent ? "DELIVERED" : "FAILED");
            logEntry.setSentAt(Instant.now());
        } catch (Exception e) {
            log.error("Notification failed: {}", e.getMessage());
            logEntry.setStatus("FAILED");
        }

        return logRepo.save(logEntry);
    }

    public Page<NotificationLog> getLogs(UUID companyId, Pageable pageable) {
        return logRepo.findByCompanyIdOrderByCreatedAtDesc(companyId, pageable);
    }

    public Page<NotificationLog> getMyNotifications(UUID employeeId, Pageable pageable) {
        return logRepo.findByEmployeeIdOrderByCreatedAtDesc(employeeId, pageable);
    }
}

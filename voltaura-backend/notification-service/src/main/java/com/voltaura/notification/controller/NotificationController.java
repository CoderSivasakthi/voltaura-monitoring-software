package com.voltaura.notification.controller;

import com.voltaura.common.dto.ApiResponse;
import com.voltaura.notification.dto.SendNotificationRequest;
import com.voltaura.notification.entity.NotificationLog;
import com.voltaura.notification.service.NotificationService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/notifications")
@RequiredArgsConstructor
@Tag(name = "Notifications")
public class NotificationController {

    private final NotificationService notificationService;

    @PostMapping("/send")
    public ResponseEntity<ApiResponse<NotificationLog>> send(
            @Valid @RequestBody SendNotificationRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(notificationService.send(request)));
    }

    @GetMapping("/logs")
    public ResponseEntity<?> logs(
            @RequestParam UUID companyId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(ApiResponse.paged(
                notificationService.getLogs(companyId,
                        PageRequest.of(page, size, Sort.by("createdAt").descending()))));
    }

    @GetMapping("/my")
    public ResponseEntity<?> my(
            @RequestHeader("X-Employee-Id") UUID employeeId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(ApiResponse.paged(
                notificationService.getMyNotifications(employeeId,
                        PageRequest.of(page, size, Sort.by("createdAt").descending()))));
    }
}

package com.voltaura.notification.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;
import java.util.UUID;

public record SendNotificationRequest(
        @NotNull UUID companyId,
        String targetType, // "ALL", "DEPARTMENT", "EMPLOYEE_LIST"
        String department,
        List<UUID> employeeIds,
        @NotBlank String channel, // "PUSH", "SMS", "EMAIL"
        String subject,
        @NotBlank String body
) {}

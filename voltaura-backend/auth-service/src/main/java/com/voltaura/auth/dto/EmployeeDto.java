package com.voltaura.auth.dto;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record EmployeeDto(
        UUID id,
        String email,
        String firstName,
        String lastName,
        String phone,
        String department,
        UUID companyId,
        boolean active,
        List<String> roles,
        Instant createdAt
) {}

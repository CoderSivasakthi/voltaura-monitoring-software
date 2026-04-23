package com.voltaura.analytics.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

public record DashboardKpiResponse(
        UUID companyId,
        LocalDate date,
        int totalEmployees,
        int presentCount,
        int absentCount,
        int lateCount,
        BigDecimal avgTrustScore,
        double attendanceRate
) {}

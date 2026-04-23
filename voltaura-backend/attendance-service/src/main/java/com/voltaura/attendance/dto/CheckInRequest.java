package com.voltaura.attendance.dto;

import jakarta.validation.constraints.NotNull;

public record CheckInRequest(
        @NotNull Double latitude,
        @NotNull Double longitude,
        Double accuracy,
        String deviceFingerprint
) {}

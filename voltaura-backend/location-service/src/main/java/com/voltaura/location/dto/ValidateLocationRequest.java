package com.voltaura.location.dto;

import jakarta.validation.constraints.NotNull;

public record ValidateLocationRequest(
        @NotNull Double latitude,
        @NotNull Double longitude,
        Double accuracy,
        Boolean isMockLocation,
        String ipAddress,
        Long timeSinceLastCheckSeconds,
        Double lastLatitude,
        Double lastLongitude
) {}

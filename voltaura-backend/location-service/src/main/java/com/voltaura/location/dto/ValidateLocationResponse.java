package com.voltaura.location.dto;

public record ValidateLocationResponse(
        boolean inside,
        double distanceMeters,
        String geofenceName,
        String enforcementMode,
        boolean spoofDetected,
        String spoofReason
) {}

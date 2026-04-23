package com.voltaura.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
        @Email @NotBlank String email,
        @NotBlank String password,
        String deviceFingerprint,
        String deviceName,
        String deviceOs,
        String appVersion
) {}

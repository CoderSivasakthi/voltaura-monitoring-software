package com.voltaura.auth.dto;

import java.util.List;
import java.util.UUID;

public record AuthResponse(
        String accessToken,
        String refreshToken,
        String tokenType,
        long expiresIn,
        UUID employeeId,
        String email,
        String fullName,
        List<String> roles
) {
    public static AuthResponse of(String accessToken, String refreshToken, long expiresIn,
                                   UUID id, String email, String fullName, List<String> roles) {
        return new AuthResponse(accessToken, refreshToken, "Bearer", expiresIn, id, email, fullName, roles);
    }
}

package com.alumnitalk.backend.dto;

import com.alumnitalk.backend.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

/**
 * Returned by POST /api/auth/login and POST /api/auth/register.
 * Carries the JWT the frontend must attach to subsequent requests
 * as "Authorization: Bearer {token}".
 */
@Getter
@Setter
@AllArgsConstructor
@Builder
public class AuthResponse {
    private String token;
    private String tokenType; // "Bearer"
    private Long userId;
    private String name;
    private String email;
    private Role role;
}

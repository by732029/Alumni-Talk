package com.alumnitalk.backend.dto;

import com.alumnitalk.backend.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * Public-facing representation of a User. Deliberately excludes the
 * password hash. Used by GET /api/users/{id}, /api/users/alumni,
 * /api/users/students, and as the response of PUT /api/users/profile.
 */
@Getter
@Setter
@AllArgsConstructor
@Builder
public class UserResponse {
    private Long id;
    private String name;
    private String email;
    private Role role;
    private String profileImage;
    private String bio;
    private Integer graduationYear;
    private String branch;
    private LocalDateTime createdAt;
}

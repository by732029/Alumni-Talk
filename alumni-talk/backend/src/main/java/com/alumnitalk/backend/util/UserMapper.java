package com.alumnitalk.backend.util;

import com.alumnitalk.backend.dto.UserResponse;
import com.alumnitalk.backend.entity.User;

/**
 * Central place for User entity -> DTO conversion so mapping logic
 * doesn't get duplicated across AuthServiceImpl, UserServiceImpl, etc.
 */
public final class UserMapper {

    private UserMapper() {
        // static utility - no instances
    }

    public static UserResponse toUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .profileImage(user.getProfileImage())
                .bio(user.getBio())
                .graduationYear(user.getGraduationYear())
                .branch(user.getBranch())
                .createdAt(user.getCreatedAt())
                .build();
    }
}

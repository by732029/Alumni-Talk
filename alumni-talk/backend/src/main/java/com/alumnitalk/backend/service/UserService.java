package com.alumnitalk.backend.service;

import com.alumnitalk.backend.dto.UserProfileUpdateRequest;
import com.alumnitalk.backend.dto.UserResponse;

import java.util.List;

public interface UserService {

    UserResponse getUserById(Long id);

    UserResponse updateProfile(String currentUserEmail, UserProfileUpdateRequest request);

    List<UserResponse> getAllAlumni();

    List<UserResponse> getAllStudents();
}

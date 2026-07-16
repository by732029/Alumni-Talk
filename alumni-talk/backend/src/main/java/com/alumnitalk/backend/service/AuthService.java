package com.alumnitalk.backend.service;

import com.alumnitalk.backend.dto.AuthResponse;
import com.alumnitalk.backend.dto.LoginRequest;
import com.alumnitalk.backend.dto.RegisterRequest;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}

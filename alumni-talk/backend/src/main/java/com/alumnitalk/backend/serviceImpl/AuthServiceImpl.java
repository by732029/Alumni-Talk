package com.alumnitalk.backend.serviceImpl;

import com.alumnitalk.backend.dto.AuthResponse;
import com.alumnitalk.backend.dto.LoginRequest;
import com.alumnitalk.backend.dto.RegisterRequest;
import com.alumnitalk.backend.entity.User;
import com.alumnitalk.backend.exception.DuplicateResourceException;
import com.alumnitalk.backend.repository.UserRepository;
import com.alumnitalk.backend.security.JwtUtil;
import com.alumnitalk.backend.security.UserPrincipal;
import com.alumnitalk.backend.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("An account with this email already exists");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .build();

        User saved = userRepository.save(user);

        UserPrincipal principal = new UserPrincipal(saved);
        String token = jwtUtil.generateToken(principal);

        return toAuthResponse(saved, token);
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        // Delegates credential checking (including BCrypt comparison) to
        // Spring Security's AuthenticationManager / DaoAuthenticationProvider.
        // Throws BadCredentialsException on mismatch, handled globally.
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalStateException("User disappeared after successful authentication"));

        UserPrincipal principal = new UserPrincipal(user);
        String token = jwtUtil.generateToken(principal);

        return toAuthResponse(user, token);
    }

    private AuthResponse toAuthResponse(User user, String token) {
        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .userId(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .build();
    }
}

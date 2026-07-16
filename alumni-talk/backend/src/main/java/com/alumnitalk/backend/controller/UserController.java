package com.alumnitalk.backend.controller;

import com.alumnitalk.backend.dto.UserProfileUpdateRequest;
import com.alumnitalk.backend.dto.UserResponse;
import com.alumnitalk.backend.security.UserPrincipal;
import com.alumnitalk.backend.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }

    // The authenticated user is resolved from the JWT (via JwtAuthenticationFilter),
    // not from the request body, so a user can never edit someone else's profile.
    @PutMapping("/profile")
    public ResponseEntity<UserResponse> updateProfile(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody UserProfileUpdateRequest request
    ) {
        UserResponse updated = userService.updateProfile(principal.getUsername(), request);
        return ResponseEntity.ok(updated);
    }

    @GetMapping("/alumni")
    public ResponseEntity<List<UserResponse>> getAllAlumni() {
        return ResponseEntity.ok(userService.getAllAlumni());
    }

    @GetMapping("/students")
    public ResponseEntity<List<UserResponse>> getAllStudents() {
        return ResponseEntity.ok(userService.getAllStudents());
    }
}

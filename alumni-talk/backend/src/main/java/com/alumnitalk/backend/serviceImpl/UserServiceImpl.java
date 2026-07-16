package com.alumnitalk.backend.serviceImpl;

import com.alumnitalk.backend.dto.UserProfileUpdateRequest;
import com.alumnitalk.backend.dto.UserResponse;
import com.alumnitalk.backend.entity.Role;
import com.alumnitalk.backend.entity.User;
import com.alumnitalk.backend.exception.ResourceNotFoundException;
import com.alumnitalk.backend.repository.UserRepository;
import com.alumnitalk.backend.service.UserService;
import com.alumnitalk.backend.util.UserMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    public UserResponse getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return UserMapper.toUserResponse(user);
    }

    @Override
    @Transactional
    public UserResponse updateProfile(String currentUserEmail, UserProfileUpdateRequest request) {
        User user = userRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Partial update: only overwrite fields the client actually sent.
        if (request.getName() != null) {
            user.setName(request.getName());
        }
        if (request.getBio() != null) {
            user.setBio(request.getBio());
        }
        if (request.getGraduationYear() != null) {
            user.setGraduationYear(request.getGraduationYear());
        }
        if (request.getBranch() != null) {
            user.setBranch(request.getBranch());
        }
        if (request.getProfileImage() != null) {
            user.setProfileImage(request.getProfileImage());
        }

        User saved = userRepository.save(user);
        return UserMapper.toUserResponse(saved);
    }

    @Override
    public List<UserResponse> getAllAlumni() {
        return userRepository.findByRole(Role.ALUMNI)
                .stream()
                .map(UserMapper::toUserResponse)
                .toList();
    }

    @Override
    public List<UserResponse> getAllStudents() {
        return userRepository.findByRole(Role.STUDENT)
                .stream()
                .map(UserMapper::toUserResponse)
                .toList();
    }
}

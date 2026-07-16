package com.alumnitalk.backend.repository;

import com.alumnitalk.backend.entity.Role;
import com.alumnitalk.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    // Used by the JWT UserDetailsService to load a user during login/auth.
    Optional<User> findByEmail(String email);

    // Used during registration to reject duplicate emails.
    boolean existsByEmail(String email);

    // Backs GET /api/users/alumni and GET /api/users/students.
    List<User> findByRole(Role role);
}

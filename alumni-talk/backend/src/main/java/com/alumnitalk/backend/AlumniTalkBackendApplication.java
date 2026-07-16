package com.alumnitalk.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Entry point for the Alumni Talk backend application.
 * Bootstraps the Spring Boot context (auto-configures web server,
 * JPA/Hibernate, and Spring Security).
 */
@SpringBootApplication
public class AlumniTalkBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(AlumniTalkBackendApplication.class, args);
    }

}

package com.alumnitalk.backend.exception;

/**
 * Thrown when a requested entity (User, Post, Comment...) doesn't exist.
 * Mapped to HTTP 404 by GlobalExceptionHandler.
 */
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}

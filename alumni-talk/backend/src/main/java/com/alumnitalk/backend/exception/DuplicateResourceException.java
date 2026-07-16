package com.alumnitalk.backend.exception;

/**
 * Thrown when trying to create a resource that violates a uniqueness
 * constraint (e.g. registering with an email that's already in use).
 * Mapped to HTTP 409 by GlobalExceptionHandler.
 */
public class DuplicateResourceException extends RuntimeException {
    public DuplicateResourceException(String message) {
        super(message);
    }
}

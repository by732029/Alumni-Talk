package com.alumnitalk.backend.exception;

/**
 * Thrown when an authenticated user tries to perform an action they don't
 * own or aren't permitted to do (e.g. deleting someone else's post).
 * Mapped to HTTP 403 by GlobalExceptionHandler.
 */
public class UnauthorizedActionException extends RuntimeException {
    public UnauthorizedActionException(String message) {
        super(message);
    }
}

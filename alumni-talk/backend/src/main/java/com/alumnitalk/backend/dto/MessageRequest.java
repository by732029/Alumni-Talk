package com.alumnitalk.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

/**
 * Payload for POST /api/messages/send. The sender is taken from the
 * authenticated JWT principal, not from this payload, to prevent spoofing.
 */
@Getter
@Setter
public class MessageRequest {

    @NotNull(message = "Receiver id is required")
    private Long receiverId;

    @NotBlank(message = "Message text is required")
    @Size(max = 2000, message = "Message must be under 2000 characters")
    private String message;
}

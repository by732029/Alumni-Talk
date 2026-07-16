package com.alumnitalk.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

/**
 * Payload for POST /api/comments.
 */
@Getter
@Setter
public class CommentRequest {

    @NotNull(message = "Post id is required")
    private Long postId;

    @NotBlank(message = "Comment text is required")
    @Size(max = 1000, message = "Comment must be under 1000 characters")
    private String commentText;
}

package com.alumnitalk.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * Response shape for GET /api/comments/post/{postId}.
 */
@Getter
@Setter
@AllArgsConstructor
@Builder
public class CommentResponse {
    private Long id;
    private String commentText;
    private LocalDateTime createdAt;
    private Long authorId;
    private String authorName;
    private String authorProfileImage;
    private Long postId;
}

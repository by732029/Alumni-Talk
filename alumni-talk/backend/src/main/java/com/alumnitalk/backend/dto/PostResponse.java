package com.alumnitalk.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * Response shape for post endpoints. Embeds a minimal author summary
 * (not the full UserResponse) to keep the feed payload lightweight.
 */
@Getter
@Setter
@AllArgsConstructor
@Builder
public class PostResponse {
    private Long id;
    private String title;
    private String description;
    private LocalDateTime createdAt;
    private AuthorSummary author;
    private long commentCount;

    @Getter
    @Setter
    @AllArgsConstructor
    @Builder
    public static class AuthorSummary {
        private Long id;
        private String name;
        private String profileImage;
    }
}

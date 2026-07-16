package com.alumnitalk.backend.util;

import com.alumnitalk.backend.dto.PostResponse;
import com.alumnitalk.backend.entity.Post;

public final class PostMapper {

    private PostMapper() {
    }

    public static PostResponse toPostResponse(Post post, long commentCount) {
        return PostResponse.builder()
                .id(post.getId())
                .title(post.getTitle())
                .description(post.getDescription())
                .createdAt(post.getCreatedAt())
                .author(PostResponse.AuthorSummary.builder()
                        .id(post.getAuthor().getId())
                        .name(post.getAuthor().getName())
                        .profileImage(post.getAuthor().getProfileImage())
                        .build())
                .commentCount(commentCount)
                .build();
    }
}

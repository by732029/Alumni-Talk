package com.alumnitalk.backend.util;

import com.alumnitalk.backend.dto.CommentResponse;
import com.alumnitalk.backend.entity.Comment;

public final class CommentMapper {

    private CommentMapper() {
    }

    public static CommentResponse toCommentResponse(Comment comment) {
        return CommentResponse.builder()
                .id(comment.getId())
                .commentText(comment.getCommentText())
                .createdAt(comment.getCreatedAt())
                .authorId(comment.getAuthor().getId())
                .authorName(comment.getAuthor().getName())
                .authorProfileImage(comment.getAuthor().getProfileImage())
                .postId(comment.getPost().getId())
                .build();
    }
}

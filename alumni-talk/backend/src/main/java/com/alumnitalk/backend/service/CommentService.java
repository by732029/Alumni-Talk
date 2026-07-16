package com.alumnitalk.backend.service;

import com.alumnitalk.backend.dto.CommentRequest;
import com.alumnitalk.backend.dto.CommentResponse;

import java.util.List;

public interface CommentService {

    CommentResponse createComment(String currentUserEmail, CommentRequest request);

    List<CommentResponse> getCommentsForPost(Long postId);
}

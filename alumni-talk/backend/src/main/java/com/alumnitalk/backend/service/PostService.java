package com.alumnitalk.backend.service;

import com.alumnitalk.backend.dto.PostRequest;
import com.alumnitalk.backend.dto.PostResponse;

import java.util.List;

public interface PostService {

    PostResponse createPost(String currentUserEmail, PostRequest request);

    List<PostResponse> getAllPosts();

    PostResponse getPostById(Long id);

    void deletePost(String currentUserEmail, Long postId);
}

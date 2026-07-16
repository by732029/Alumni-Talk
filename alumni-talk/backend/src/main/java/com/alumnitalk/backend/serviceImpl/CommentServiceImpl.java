package com.alumnitalk.backend.serviceImpl;

import com.alumnitalk.backend.dto.CommentRequest;
import com.alumnitalk.backend.dto.CommentResponse;
import com.alumnitalk.backend.entity.Comment;
import com.alumnitalk.backend.entity.Post;
import com.alumnitalk.backend.entity.User;
import com.alumnitalk.backend.exception.ResourceNotFoundException;
import com.alumnitalk.backend.repository.CommentRepository;
import com.alumnitalk.backend.repository.PostRepository;
import com.alumnitalk.backend.repository.UserRepository;
import com.alumnitalk.backend.service.CommentService;
import com.alumnitalk.backend.util.CommentMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CommentServiceImpl implements CommentService {

    private final CommentRepository commentRepository;
    private final PostRepository postRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public CommentResponse createComment(String currentUserEmail, CommentRequest request) {
        User author = userRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Post post = postRepository.findById(request.getPostId())
                .orElseThrow(() -> new ResourceNotFoundException("Post not found with id: " + request.getPostId()));

        Comment comment = Comment.builder()
                .commentText(request.getCommentText())
                .author(author)
                .post(post)
                .build();

        Comment saved = commentRepository.save(comment);
        return CommentMapper.toCommentResponse(saved);
    }

    @Override
    public List<CommentResponse> getCommentsForPost(Long postId) {
        if (!postRepository.existsById(postId)) {
            throw new ResourceNotFoundException("Post not found with id: " + postId);
        }
        return commentRepository.findByPostIdOrderByCreatedAtAsc(postId)
                .stream()
                .map(CommentMapper::toCommentResponse)
                .toList();
    }
}

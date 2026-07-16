package com.alumnitalk.backend.serviceImpl;

import com.alumnitalk.backend.dto.PostRequest;
import com.alumnitalk.backend.dto.PostResponse;
import com.alumnitalk.backend.entity.Post;
import com.alumnitalk.backend.entity.User;
import com.alumnitalk.backend.exception.ResourceNotFoundException;
import com.alumnitalk.backend.exception.UnauthorizedActionException;
import com.alumnitalk.backend.repository.CommentRepository;
import com.alumnitalk.backend.repository.PostRepository;
import com.alumnitalk.backend.repository.UserRepository;
import com.alumnitalk.backend.service.PostService;
import com.alumnitalk.backend.util.PostMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PostServiceImpl implements PostService {

    private final PostRepository postRepository;
    private final CommentRepository commentRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public PostResponse createPost(String currentUserEmail, PostRequest request) {
        User author = userRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Post post = Post.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .author(author)
                .build();

        Post saved = postRepository.save(post);
        return PostMapper.toPostResponse(saved, 0);
    }

    @Override
    public List<PostResponse> getAllPosts() {
        return postRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(post -> PostMapper.toPostResponse(post, commentRepository.countByPostId(post.getId())))
                .toList();
    }

    @Override
    public PostResponse getPostById(Long id) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Post not found with id: " + id));
        return PostMapper.toPostResponse(post, commentRepository.countByPostId(post.getId()));
    }

    @Override
    @Transactional
    public void deletePost(String currentUserEmail, Long postId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new ResourceNotFoundException("Post not found with id: " + postId));

        if (!post.getAuthor().getEmail().equals(currentUserEmail)) {
            throw new UnauthorizedActionException("You can only delete your own posts");
        }

        postRepository.delete(post);
    }
}

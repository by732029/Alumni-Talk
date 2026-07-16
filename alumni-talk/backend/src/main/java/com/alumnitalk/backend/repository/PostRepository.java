package com.alumnitalk.backend.repository;

import com.alumnitalk.backend.entity.Post;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PostRepository extends JpaRepository<Post, Long> {

    // Newest posts first - powers the GET /api/posts feed.
    List<Post> findAllByOrderByCreatedAtDesc();

    // Used to list a single author's posts (e.g. on a profile page).
    List<Post> findByAuthorIdOrderByCreatedAtDesc(Long authorId);
}

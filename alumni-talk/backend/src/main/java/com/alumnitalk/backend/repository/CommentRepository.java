package com.alumnitalk.backend.repository;

import com.alumnitalk.backend.entity.Comment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentRepository extends JpaRepository<Comment, Long> {

    // Backs GET /api/comments/post/{postId} - oldest first (chronological thread).
    List<Comment> findByPostIdOrderByCreatedAtAsc(Long postId);

    // Lightweight COUNT query used by PostMapper - avoids lazy-loading the
    // full comments collection just to report how many there are.
    long countByPostId(Long postId);
}

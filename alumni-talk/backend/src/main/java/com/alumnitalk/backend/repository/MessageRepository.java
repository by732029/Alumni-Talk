package com.alumnitalk.backend.repository;

import com.alumnitalk.backend.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MessageRepository extends JpaRepository<Message, Long> {

    // Fetches the full chat history between two users in either direction,
    // ordered oldest -> newest. Backs GET /api/messages/conversation/{userId}.
    @Query("""
            SELECT m FROM Message m
            WHERE (m.sender.id = :userAId AND m.receiver.id = :userBId)
               OR (m.sender.id = :userBId AND m.receiver.id = :userAId)
            ORDER BY m.timestamp ASC
            """)
    List<Message> findConversationBetween(@Param("userAId") Long userAId, @Param("userBId") Long userBId);
}

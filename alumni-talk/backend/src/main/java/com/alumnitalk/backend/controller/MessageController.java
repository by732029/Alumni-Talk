package com.alumnitalk.backend.controller;

import com.alumnitalk.backend.dto.MessageRequest;
import com.alumnitalk.backend.dto.MessageResponse;
import com.alumnitalk.backend.security.UserPrincipal;
import com.alumnitalk.backend.service.MessageService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;

    @PostMapping("/send")
    public ResponseEntity<MessageResponse> sendMessage(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody MessageRequest request
    ) {
        MessageResponse sent = messageService.sendMessage(principal.getUsername(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(sent);
    }

    // Full chat history (both directions) between the authenticated user and userId.
    @GetMapping("/conversation/{userId}")
    public ResponseEntity<List<MessageResponse>> getConversation(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long userId
    ) {
        return ResponseEntity.ok(messageService.getConversation(principal.getUsername(), userId));
    }
}

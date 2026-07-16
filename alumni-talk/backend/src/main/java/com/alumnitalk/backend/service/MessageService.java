package com.alumnitalk.backend.service;

import com.alumnitalk.backend.dto.MessageRequest;
import com.alumnitalk.backend.dto.MessageResponse;

import java.util.List;

public interface MessageService {

    MessageResponse sendMessage(String currentUserEmail, MessageRequest request);

    List<MessageResponse> getConversation(String currentUserEmail, Long otherUserId);
}

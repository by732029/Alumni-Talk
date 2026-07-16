package com.alumnitalk.backend.serviceImpl;

import com.alumnitalk.backend.dto.MessageRequest;
import com.alumnitalk.backend.dto.MessageResponse;
import com.alumnitalk.backend.entity.Message;
import com.alumnitalk.backend.entity.User;
import com.alumnitalk.backend.exception.ResourceNotFoundException;
import com.alumnitalk.backend.repository.MessageRepository;
import com.alumnitalk.backend.repository.UserRepository;
import com.alumnitalk.backend.service.MessageService;
import com.alumnitalk.backend.util.MessageMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MessageServiceImpl implements MessageService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public MessageResponse sendMessage(String currentUserEmail, MessageRequest request) {
        User sender = userRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (sender.getId().equals(request.getReceiverId())) {
            throw new IllegalArgumentException("You cannot send a message to yourself");
        }

        User receiver = userRepository.findById(request.getReceiverId())
                .orElseThrow(() -> new ResourceNotFoundException("Recipient not found with id: " + request.getReceiverId()));

        Message message = Message.builder()
                .sender(sender)
                .receiver(receiver)
                .message(request.getMessage())
                .build();

        Message saved = messageRepository.save(message);
        return MessageMapper.toMessageResponse(saved);
    }

    @Override
    public List<MessageResponse> getConversation(String currentUserEmail, Long otherUserId) {
        User currentUser = userRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!userRepository.existsById(otherUserId)) {
            throw new ResourceNotFoundException("User not found with id: " + otherUserId);
        }

        return messageRepository.findConversationBetween(currentUser.getId(), otherUserId)
                .stream()
                .map(MessageMapper::toMessageResponse)
                .toList();
    }
}

package com.alumnitalk.backend.util;

import com.alumnitalk.backend.dto.MessageResponse;
import com.alumnitalk.backend.entity.Message;

public final class MessageMapper {

    private MessageMapper() {
    }

    public static MessageResponse toMessageResponse(Message message) {
        return MessageResponse.builder()
                .id(message.getId())
                .senderId(message.getSender().getId())
                .senderName(message.getSender().getName())
                .receiverId(message.getReceiver().getId())
                .receiverName(message.getReceiver().getName())
                .message(message.getMessage())
                .timestamp(message.getTimestamp())
                .build();
    }
}

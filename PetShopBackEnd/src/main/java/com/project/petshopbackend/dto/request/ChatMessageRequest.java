package com.project.petshopbackend.dto.request;

import lombok.Data;

/**
 * Request gửi tin nhắn vào 1 phòng chat (pub/sub theo roomId).
 * Dùng cho cả REST POST và WebSocket @MessageMapping.
 */
@Data
public class ChatMessageRequest {
    private Integer roomId;   // ID phòng đã tồn tại
    private String content;   // Nội dung tin nhắn
}

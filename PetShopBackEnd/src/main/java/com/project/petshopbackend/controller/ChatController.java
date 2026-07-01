package com.project.petshopbackend.controller;

import com.project.petshopbackend.dto.request.ChatMessageRequest;
import com.project.petshopbackend.dto.request.CreateChatRoomRequest;
import com.project.petshopbackend.dto.response.ChatMessageResponse;
import com.project.petshopbackend.dto.response.ChatRoomResponse;
import com.project.petshopbackend.entity.User;
import com.project.petshopbackend.exception.ApiResponse;
import com.project.petshopbackend.exception.AppException;
import com.project.petshopbackend.exception.ErrorCode;
import com.project.petshopbackend.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Chat Controller theo mô hình pub/sub Room.
 *
 * === REST API ===
 * POST   /api/chat/rooms/direct?partnerId={id}   → lấy hoặc tạo phòng DIRECT
 * POST   /api/chat/rooms/group                   → tạo phòng GROUP
 * GET    /api/chat/rooms                         → danh sách phòng của tôi
 * GET    /api/chat/rooms/{roomId}                → chi tiết phòng
 * GET    /api/chat/rooms/{roomId}/messages       → lịch sử tin nhắn
 * POST   /api/chat/messages                      → gửi tin (broadcast qua WS)
 *
 * === WebSocket (STOMP) ===
 * Client SUBSCRIBE: /topic/chat/{roomId}         → nhận tin real-time
 * Client SEND:      /app/chat                    → gửi tin qua WS (server lưu + broadcast)
 */
@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;

    // -------------------------------------------------------
    // ROOM
    // -------------------------------------------------------

    /**
     * Lấy hoặc tạo phòng DIRECT 1-1 với partner.
     * Nếu đã tồn tại → trả về phòng cũ (idempotent).
     */
    @PostMapping("/rooms/direct")
    public ApiResponse<ChatRoomResponse> getOrCreateDirectRoom(@RequestParam Integer partnerId) {
        User me = currentUser();
        return ApiResponse.<ChatRoomResponse>builder()
                .data(chatService.getOrCreateDirectRoom(me, partnerId))
                .build();
    }

    /**
     * Tạo phòng GROUP mới.
     */
    @PostMapping("/rooms/group")
    public ApiResponse<ChatRoomResponse> createGroupRoom(@RequestBody CreateChatRoomRequest request) {
        User me = currentUser();
        request.setType("GROUP");
        return ApiResponse.<ChatRoomResponse>builder()
                .data(chatService.createGroupRoom(me, request))
                .build();
    }

    /**
     * Danh sách phòng tôi đang tham gia.
     */
    @GetMapping("/rooms")
    public ApiResponse<List<ChatRoomResponse>> myRooms() {
        User me = currentUser();
        return ApiResponse.<List<ChatRoomResponse>>builder()
                .data(chatService.getMyRooms(me.getId()))
                .build();
    }

    /**
     * Chi tiết 1 phòng.
     */
    @GetMapping("/rooms/{roomId}")
    public ApiResponse<ChatRoomResponse> roomDetail(@PathVariable Integer roomId) {
        return ApiResponse.<ChatRoomResponse>builder()
                .data(chatService.getRoomById(roomId))
                .build();
    }

    // -------------------------------------------------------
    // MESSAGE
    // -------------------------------------------------------

    /**
     * Lấy lịch sử tin nhắn của 1 phòng.
     */
    @GetMapping("/rooms/{roomId}/messages")
    public ApiResponse<List<ChatMessageResponse>> messages(@PathVariable Integer roomId) {
        return ApiResponse.<List<ChatMessageResponse>>builder()
                .data(chatService.getMessages(roomId))
                .build();
    }

    /**
     * Gửi tin nhắn qua REST.
     * Sau khi lưu → tự động broadcast qua WebSocket tới /topic/chat/{roomId}.
     */
    @PostMapping("/messages")
    public ApiResponse<ChatMessageResponse> sendMessage(@RequestBody ChatMessageRequest request) {
        User me = currentUser();
        return ApiResponse.<ChatMessageResponse>builder()
                .data(chatService.sendMessage(me, request))
                .build();
    }

    /**
     * Gửi tin nhắn qua WebSocket STOMP.
     * Client gửi tới: /app/chat
     * Server broadcast tới: /topic/chat/{roomId}
     */
    @MessageMapping("/chat")
    public void sendMessageWs(@Payload ChatMessageRequest request,
                               Authentication authentication) {
        if (authentication != null && authentication.getPrincipal() instanceof User user) {
            chatService.sendMessage(user, request);
        }
    }

    // ---
    private User currentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !(auth.getPrincipal() instanceof User user)) {
            throw new AppException(ErrorCode.UNAUTHEN);
        }
        return user;
    }
}

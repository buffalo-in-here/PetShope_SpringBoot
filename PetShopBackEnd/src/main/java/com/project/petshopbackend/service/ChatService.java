package com.project.petshopbackend.service;

import com.project.petshopbackend.dto.request.ChatMessageRequest;
import com.project.petshopbackend.dto.request.CreateChatRoomRequest;
import com.project.petshopbackend.dto.response.ChatMemberResponse;
import com.project.petshopbackend.dto.response.ChatMessageResponse;
import com.project.petshopbackend.dto.response.ChatRoomResponse;
import com.project.petshopbackend.entity.ChatMessage;
import com.project.petshopbackend.entity.ChatRoom;
import com.project.petshopbackend.entity.ChatRoomMember;
import com.project.petshopbackend.entity.User;
import com.project.petshopbackend.exception.AppException;
import com.project.petshopbackend.exception.ErrorCode;
import com.project.petshopbackend.repository.IChatMessageRepository;
import com.project.petshopbackend.repository.IChatRoomMemberRepository;
import com.project.petshopbackend.repository.IChatRoomRepository;
import com.project.petshopbackend.repository.IUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Service quản lý Chat theo mô hình pub/sub Room/Channel.
 *
 * Luồng DIRECT chat:
 *  1. Client gọi POST /api/chat/rooms/direct?partnerId=X
 *     → Nếu đã tồn tại room DIRECT giữa 2 người → trả về room cũ.
 *     → Nếu chưa → tạo room mới + thêm 2 thành viên.
 *  2. Client subscribe WebSocket vào /topic/chat/{roomId}
 *  3. Client gửi tin qua POST /api/chat/messages hoặc @MessageMapping /app/chat
 *     → Server lưu DB, broadcast tới /topic/chat/{roomId}
 */
@Service
@RequiredArgsConstructor
public class ChatService {

    private final IChatRoomRepository chatRoomRepository;
    private final IChatRoomMemberRepository chatRoomMemberRepository;
    private final IChatMessageRepository chatMessageRepository;
    private final IUserRepository userRepository;
    private final SimpMessagingTemplate messagingTemplate;

    // ============================================================
    // ROOM MANAGEMENT
    // ============================================================

    /**
     * Lấy hoặc tạo phòng DIRECT chat giữa 2 user.
     * Đảm bảo không tạo phòng trùng (idempotent).
     */
    @Transactional
    public ChatRoomResponse getOrCreateDirectRoom(User me, Integer partnerId) {
        User partner = userRepository.findById(partnerId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        // Kiểm tra đã có room DIRECT giữa 2 người chưa
        Optional<ChatRoom> existing = chatRoomRepository.findDirectRoom(me.getId(), partnerId);
        if (existing.isPresent()) {
            return toRoomResponse(existing.get());
        }

        // Tạo room mới
        ChatRoom room = new ChatRoom();
        room.setType("DIRECT");
        room.setCreateDate(new Date());
        ChatRoom saved = chatRoomRepository.save(room);

        // Thêm 2 thành viên
        addMember(saved, me);
        addMember(saved, partner);

        return toRoomResponse(saved);
    }

    /**
     * Tạo phòng GROUP chat.
     */
    @Transactional
    public ChatRoomResponse createGroupRoom(User creator, CreateChatRoomRequest request) {
        ChatRoom room = new ChatRoom();
        room.setType("GROUP");
        room.setName(request.getName());
        room.setCreateDate(new Date());
        ChatRoom saved = chatRoomRepository.save(room);

        // Thêm người tạo
        addMember(saved, creator);

        // Thêm các thành viên được chỉ định
        if (request.getMemberIds() != null) {
            for (Integer memberId : request.getMemberIds()) {
                if (!memberId.equals(creator.getId())) {
                    userRepository.findById(memberId).ifPresent(u -> addMember(saved, u));
                }
            }
        }

        return toRoomResponse(saved);
    }

    /**
     * Lấy danh sách tất cả phòng của user hiện tại.
     */
    public List<ChatRoomResponse> getMyRooms(Integer userId) {
        return chatRoomRepository.findRoomsByUserId(userId)
                .stream().map(this::toRoomResponse).collect(Collectors.toList());
    }

    /**
     * Lấy thông tin chi tiết 1 phòng.
     */
    public ChatRoomResponse getRoomById(Integer roomId) {
        ChatRoom room = chatRoomRepository.findById(roomId)
                .orElseThrow(() -> new AppException(ErrorCode.ROOM_NOT_FOUND));
        return toRoomResponse(room);
    }

    // ============================================================
    // MESSAGE
    // ============================================================

    /**
     * Gửi tin nhắn vào phòng.
     * Sau khi lưu DB, broadcast qua WebSocket tới /topic/chat/{roomId}.
     */
    @Transactional
    public ChatMessageResponse sendMessage(User sender, ChatMessageRequest request) {
        ChatRoom room = chatRoomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new AppException(ErrorCode.ROOM_NOT_FOUND));

        // Kiểm tra sender có phải thành viên phòng không
        boolean isMember = chatRoomMemberRepository
                .existsByChatRoomIdAndUserId(room.getId(), sender.getId());
        if (!isMember) {
            throw new AppException(ErrorCode.FORBIDDEN);
        }

        ChatMessage message = new ChatMessage();
        message.setChatRoom(room);
        message.setSender(sender);
        message.setContent(request.getContent());
        message.setCreateDate(new Date());
        ChatMessage saved = chatMessageRepository.save(message);

        ChatMessageResponse response = toMessageResponse(saved);

        // Pub/Sub: broadcast tới tất cả subscriber của topic phòng này
        messagingTemplate.convertAndSend("/topic/chat/" + room.getId(), response);

        return response;
    }

    /**
     * Lấy lịch sử tin nhắn của 1 phòng.
     */
    public List<ChatMessageResponse> getMessages(Integer roomId) {
        chatRoomRepository.findById(roomId)
                .orElseThrow(() -> new AppException(ErrorCode.ROOM_NOT_FOUND));
        return chatMessageRepository.findByChatRoomIdOrderByCreateDateAsc(roomId)
                .stream().map(this::toMessageResponse).collect(Collectors.toList());
    }

    // ============================================================
    // HELPER
    // ============================================================

    private void addMember(ChatRoom room, User user) {
        ChatRoomMember member = new ChatRoomMember();
        member.setChatRoom(room);
        member.setUser(user);
        member.setJoinedDate(new Date());
        chatRoomMemberRepository.save(member);
    }

    private ChatRoomResponse toRoomResponse(ChatRoom room) {
        List<ChatMemberResponse> members = chatRoomMemberRepository
                .findByChatRoomId(room.getId())
                .stream()
                .map(m -> ChatMemberResponse.builder()
                        .userId(m.getUser().getId())
                        .username(m.getUser().getUsername())
                        .joinedDate(m.getJoinedDate())
                        .build())
                .collect(Collectors.toList());

        // Tin nhắn cuối cùng
        List<ChatMessage> msgs = chatMessageRepository.findByChatRoomIdOrderByCreateDateAsc(room.getId());
        ChatMessageResponse lastMsg = msgs.isEmpty() ? null : toMessageResponse(msgs.get(msgs.size() - 1));

        return ChatRoomResponse.builder()
                .id(room.getId())
                .type(room.getType())
                .name(room.getName())
                .createDate(room.getCreateDate())
                .members(members)
                .lastMessage(lastMsg)
                .build();
    }

    private ChatMessageResponse toMessageResponse(ChatMessage m) {
        return ChatMessageResponse.builder()
                .id(m.getId())
                .roomId(m.getChatRoom().getId())
                .content(m.getContent())
                .createDate(m.getCreateDate())
                .senderId(m.getSender().getId())
                .senderName(m.getSender().getUsername())
                .build();
    }
}

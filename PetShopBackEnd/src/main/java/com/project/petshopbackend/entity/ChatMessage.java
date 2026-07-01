package com.project.petshopbackend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;

/**
 * Tin nhắn trong một phòng chat (ChatRoom).
 * Thay vì sender→receiver trực tiếp, tin nhắn thuộc về 1 Room.
 * WebSocket broadcast tới /topic/chat/{roomId} khi có tin mới.
 */
@Entity
@Table(name = "tbl_chat_message")
@Getter
@Setter
@NoArgsConstructor
public class ChatMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @Column(name = "content", nullable = false, length = 2000)
    private String content;

    @Column(name = "create_date", nullable = false)
    private Date createDate = new Date();

    // Người gửi
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sender_id", nullable = false)
    private User sender;

    // Phòng chat mà tin nhắn này thuộc về (pub/sub theo roomId)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "room_id", nullable = false)
    private ChatRoom chatRoom;
}

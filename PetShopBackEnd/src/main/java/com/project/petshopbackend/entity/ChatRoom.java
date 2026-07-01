package com.project.petshopbackend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 * Phòng chat (Room/Channel) theo mô hình pub/sub.
 * type = DIRECT : chat 1-1 (hiện tại)
 * type = GROUP  : chat nhóm (mở rộng sau)
 *
 * WebSocket: mỗi room có 1 topic riêng /topic/chat/{roomId}
 */
@Entity
@Table(name = "tbl_chat_room")
@Getter
@Setter
@NoArgsConstructor
public class ChatRoom {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    /**
     * Loại phòng: DIRECT (chat đơn) | GROUP (chat nhóm).
     */
    @Column(name = "type", nullable = false, length = 20)
    private String type = "DIRECT";

    /**
     * Tên phòng — bắt buộc với GROUP, tuỳ chọn với DIRECT.
     */
    @Column(name = "name", length = 200)
    private String name;

    @Column(name = "create_date", nullable = false)
    private Date createDate = new Date();

    /**
     * Danh sách thành viên của phòng.
     */
    @OneToMany(mappedBy = "chatRoom", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ChatRoomMember> members = new ArrayList<>();

    /**
     * Các tin nhắn trong phòng.
     */
    @OneToMany(mappedBy = "chatRoom", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ChatMessage> messages = new ArrayList<>();
}

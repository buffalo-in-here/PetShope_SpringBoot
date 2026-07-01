package com.project.petshopbackend.repository;

import com.project.petshopbackend.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IChatMessageRepository extends JpaRepository<ChatMessage, Integer> {

    /**
     * Lấy toàn bộ tin nhắn trong 1 phòng, sắp xếp thứ tự thời gian.
     */
    List<ChatMessage> findByChatRoomIdOrderByCreateDateAsc(Integer roomId);
}

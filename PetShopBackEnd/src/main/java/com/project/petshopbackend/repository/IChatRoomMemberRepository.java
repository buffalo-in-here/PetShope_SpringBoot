package com.project.petshopbackend.repository;

import com.project.petshopbackend.entity.ChatRoomMember;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IChatRoomMemberRepository extends JpaRepository<ChatRoomMember, Integer> {

    List<ChatRoomMember> findByChatRoomId(Integer roomId);

    boolean existsByChatRoomIdAndUserId(Integer roomId, Integer userId);
}

package com.project.petshopbackend.repository;

import com.project.petshopbackend.entity.ChatRoom;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface IChatRoomRepository extends JpaRepository<ChatRoom, Integer> {

    /**
     * Tìm phòng DIRECT đã tồn tại giữa 2 user (dùng để tránh tạo trùng).
     * Logic: lấy room có type=DIRECT, có cả userId1 và userId2 là thành viên.
     */
    @Query("SELECT r FROM ChatRoom r " +
           "WHERE r.type = 'DIRECT' " +
           "AND EXISTS (SELECT m FROM ChatRoomMember m WHERE m.chatRoom = r AND m.user.id = :userId1) " +
           "AND EXISTS (SELECT m FROM ChatRoomMember m WHERE m.chatRoom = r AND m.user.id = :userId2)")
    Optional<ChatRoom> findDirectRoom(@Param("userId1") Integer userId1,
                                      @Param("userId2") Integer userId2);

    /**
     * Lấy danh sách tất cả phòng mà 1 user tham gia.
     */
    @Query("SELECT r FROM ChatRoom r " +
           "JOIN ChatRoomMember m ON m.chatRoom = r " +
           "WHERE m.user.id = :userId " +
           "ORDER BY r.createDate DESC")
    List<ChatRoom> findRoomsByUserId(@Param("userId") Integer userId);
}

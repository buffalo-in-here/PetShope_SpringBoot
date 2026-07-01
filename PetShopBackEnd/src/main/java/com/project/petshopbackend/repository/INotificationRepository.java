package com.project.petshopbackend.repository;

import com.project.petshopbackend.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface INotificationRepository extends JpaRepository<Notification, Integer> {

    // Lấy thông báo của 1 user cụ thể, mới nhất trước
    List<Notification> findByUserIdOrderByCreateDateDesc(Integer userId);

    // Lấy thông báo dành cho admin (user = null)
    List<Notification> findByUserIsNullOrderByCreateDateDesc();

    // Đếm số thông báo chưa đọc của user
    @Query("SELECT COUNT(n) FROM Notification n WHERE n.user.id = :userId AND n.isRead = false")
    Integer countUnreadByUserId(@Param("userId") Integer userId);

    // Đếm số thông báo admin chưa đọc
    @Query("SELECT COUNT(n) FROM Notification n WHERE n.user IS NULL AND n.isRead = false")
    Integer countUnreadForAdmin();
}

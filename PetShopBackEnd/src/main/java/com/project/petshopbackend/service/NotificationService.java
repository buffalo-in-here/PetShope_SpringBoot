package com.project.petshopbackend.service;

import com.project.petshopbackend.dto.response.NotificationResponse;
import com.project.petshopbackend.entity.Notification;
import com.project.petshopbackend.entity.User;
import com.project.petshopbackend.repository.INotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final INotificationRepository notificationRepository;
    private final SimpMessagingTemplate messagingTemplate;

    /**
     * Gửi thông báo đến admin (broadcast tới /topic/admin-notifications).
     */
    public Notification sendToAdmin(String type, String title, String content, String refUrl) {
        Notification notification = new Notification();
        notification.setType(type);
        notification.setTitle(title);
        notification.setContent(content);
        notification.setRefUrl(refUrl);
        notification.setUser(null); // null = admin
        notification.setIsRead(false);
        notification.setCreateDate(new Date());
        Notification saved = notificationRepository.save(notification);

        // Push real-time qua WebSocket
        messagingTemplate.convertAndSend("/topic/admin-notifications", toResponse(saved));
        return saved;
    }

    /**
     * Gửi thông báo đến 1 user cụ thể (private: /user/{username}/queue/notifications).
     */
    public Notification sendToUser(User user, String type, String title, String content, String refUrl) {
        Notification notification = new Notification();
        notification.setType(type);
        notification.setTitle(title);
        notification.setContent(content);
        notification.setRefUrl(refUrl);
        notification.setUser(user);
        notification.setIsRead(false);
        notification.setCreateDate(new Date());
        Notification saved = notificationRepository.save(notification);

        // Push real-time qua WebSocket tới đúng user
        messagingTemplate.convertAndSendToUser(
                user.getUsername(),
                "/queue/notifications",
                toResponse(saved)
        );
        return saved;
    }

    /**
     * Lấy danh sách thông báo dành cho admin.
     */
    public List<NotificationResponse> getAdminNotifications() {
        return notificationRepository.findByUserIsNullOrderByCreateDateDesc()
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    /**
     * Lấy danh sách thông báo của 1 user.
     */
    public List<NotificationResponse> getUserNotifications(Integer userId) {
        return notificationRepository.findByUserIdOrderByCreateDateDesc(userId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    /**
     * Đánh dấu đã đọc 1 thông báo.
     */
    public void markAsRead(Integer notificationId) {
        notificationRepository.findById(notificationId).ifPresent(n -> {
            n.setIsRead(true);
            notificationRepository.save(n);
        });
    }

    /**
     * Đếm số thông báo chưa đọc của admin.
     */
    public Integer countUnreadForAdmin() {
        Integer count = notificationRepository.countUnreadForAdmin();
        return count != null ? count : 0;
    }

    /**
     * Đếm số thông báo chưa đọc của user.
     */
    public Integer countUnreadForUser(Integer userId) {
        Integer count = notificationRepository.countUnreadByUserId(userId);
        return count != null ? count : 0;
    }

    // --- Mapping ---
    private NotificationResponse toResponse(Notification n) {
        return NotificationResponse.builder()
                .id(n.getId())
                .type(n.getType())
                .title(n.getTitle())
                .content(n.getContent())
                .refUrl(n.getRefUrl())
                .isRead(n.getIsRead())
                .createDate(n.getCreateDate())
                .build();
    }
}

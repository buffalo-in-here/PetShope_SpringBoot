package com.project.petshopbackend.controller;

import com.project.petshopbackend.dto.response.NotificationResponse;
import com.project.petshopbackend.entity.User;
import com.project.petshopbackend.exception.ApiResponse;
import com.project.petshopbackend.exception.AppException;
import com.project.petshopbackend.exception.ErrorCode;
import com.project.petshopbackend.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.annotation.Secured;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST API cho thông báo.
 * - Admin: GET /api/notifications/admin, PATCH /api/notifications/{id}/read
 * - Client: GET /api/notifications/me, PATCH /api/notifications/{id}/read
 *
 * Thông báo được push real-time qua WebSocket bởi NotificationService.
 */
@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    /**
     * Admin lấy danh sách thông báo dành cho admin.
     */
    @GetMapping("/admin")
    @Secured({"ROLE_ADMIN", "ROLE_STAFF"})
    public ApiResponse<List<NotificationResponse>> getAdminNotifications() {
        return ApiResponse.<List<NotificationResponse>>builder()
                .data(notificationService.getAdminNotifications())
                .build();
    }

    /**
     * Admin lấy số thông báo chưa đọc.
     */
    @GetMapping("/admin/unread-count")
    @Secured({"ROLE_ADMIN", "ROLE_STAFF"})
    public ApiResponse<Map<String, Integer>> getAdminUnreadCount() {
        return ApiResponse.<Map<String, Integer>>builder()
                .data(Map.of("count", notificationService.countUnreadForAdmin()))
                .build();
    }

    /**
     * User lấy danh sách thông báo của mình.
     */
    @GetMapping("/me")
    public ApiResponse<List<NotificationResponse>> getMyNotifications() {
        User user = currentUser();
        return ApiResponse.<List<NotificationResponse>>builder()
                .data(notificationService.getUserNotifications(user.getId()))
                .build();
    }

    /**
     * User lấy số thông báo chưa đọc.
     */
    @GetMapping("/me/unread-count")
    public ApiResponse<Map<String, Integer>> getMyUnreadCount() {
        User user = currentUser();
        return ApiResponse.<Map<String, Integer>>builder()
                .data(Map.of("count", notificationService.countUnreadForUser(user.getId())))
                .build();
    }

    /**
     * Đánh dấu 1 thông báo đã đọc.
     */
    @PatchMapping("/{id}/read")
    public ApiResponse<Void> markAsRead(@PathVariable Integer id) {
        notificationService.markAsRead(id);
        return ApiResponse.<Void>builder().message("Đã đánh dấu đã đọc").build();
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

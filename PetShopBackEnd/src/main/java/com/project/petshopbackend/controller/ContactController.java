package com.project.petshopbackend.controller;

import com.project.petshopbackend.dto.request.ContactRequest;
import com.project.petshopbackend.exception.ApiResponse;
import com.project.petshopbackend.service.ContactService;
import com.project.petshopbackend.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * API liên hệ. Nhận dữ liệu từ khách hàng và chuyển giao cho Service xử lý.
 */
@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;
    private final NotificationService notificationService;

    @PostMapping
    public ApiResponse<Void> send(@RequestBody ContactRequest request) {
        contactService.saveContact(request);

        // Gửi thông báo real-time đến admin
        notificationService.sendToAdmin(
                "CONTACT",
                "Tin nhắn liên hệ mới",
                "Khách hàng " + request.getName() + " vừa gửi tin nhắn liên hệ",
                "/api/admin/contacts"
        );

        return ApiResponse.<Void>builder()
                .message("Thông tin của " + request.getName() + " đã được gửi thành công")
                .build();
    }
}

package com.project.petshopbackend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;

/**
 * Thông báo cho người dùng.
 * - Admin nhận: FEEDBACK (đánh giá sản phẩm mới), ORDER_NEW (đơn hàng mới), CONTACT (tin nhắn liên hệ).
 * - Client nhận: ORDER_STATUS (đơn hàng thay đổi trạng thái), COMMENT_REPLY (ai đó trả lời comment).
 */
@Entity
@Table(name = "tbl_notification")
@Getter
@Setter
@NoArgsConstructor
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    // Loại thông báo: FEEDBACK | ORDER_NEW | CONTACT | ORDER_STATUS | COMMENT_REPLY
    @Column(name = "type", nullable = false, length = 50)
    private String type;

    @Column(name = "title", nullable = false, length = 200)
    private String title;

    @Column(name = "content", nullable = false, length = 1000)
    private String content;

    // Link điều hướng khi click vào thông báo (tuỳ chọn)
    @Column(name = "ref_url", length = 500)
    private String refUrl;

    @Column(name = "is_read", nullable = false)
    private Boolean isRead = Boolean.FALSE;

    @Column(name = "create_date", nullable = false)
    private Date createDate = new Date();

    // Người nhận thông báo (null = thông báo dành cho admin)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;
}

package com.project.petshopbackend.dto.request;

import lombok.Data;

import java.util.List;

/**
 * Request tạo phòng chat.
 * - type = DIRECT : chat 1-1, memberIds phải có đúng 1 người (người kia là caller)
 * - type = GROUP  : chat nhóm, memberIds có thể nhiều người
 */
@Data
public class CreateChatRoomRequest {
    private String type = "DIRECT";      // DIRECT | GROUP
    private String name;                 // Tên phòng (bắt buộc với GROUP)
    private List<Integer> memberIds;     // Danh sách userId muốn thêm vào phòng
}

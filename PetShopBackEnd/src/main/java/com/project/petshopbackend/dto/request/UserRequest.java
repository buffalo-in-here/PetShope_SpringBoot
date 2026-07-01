package com.project.petshopbackend.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Dùng cho admin thêm/sửa user. Khi password rỗng (lúc sửa) thì giữ nguyên mật khẩu cũ.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserRequest {
    private Integer id; // null = create
    private String username;
    private String password;
    private String name;
    private String email;
    private String mobile;
    private String address;
    private String roleName; // ví dụ ROLE_ADMIN, ROLE_STAFF, ROLE_USER
}

package com.project.petshopbackend.controller.admin;

import com.project.petshopbackend.dto.request.UserRequest;
import com.project.petshopbackend.dto.response.PageResponse;
import com.project.petshopbackend.dto.response.UserResponse;
import com.project.petshopbackend.entity.Role;
import com.project.petshopbackend.entity.User;
import com.project.petshopbackend.exception.ApiResponse;
import com.project.petshopbackend.exception.AppException;
import com.project.petshopbackend.exception.ErrorCode;
import com.project.petshopbackend.mapper.DtoMapper;
import com.project.petshopbackend.service.RoleService;
import com.project.petshopbackend.service.UserService;
import com.project.petshopbackend.util.Constants;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Quản lý user (thay UserController cũ: /admin/user/*).
 */
@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
public class AdminUserController {

    private static final String DEFAULT_ROLE = "ROLE_USER";

    private final UserService userService;
    private final RoleService roleService;
    private final PasswordEncoder passwordEncoder;

    @GetMapping
    public ApiResponse<PageResponse<UserResponse>> list(
            @RequestParam(name = "page", defaultValue = "1") int page) {

        List<User> all = userService.findAllActive();
        int totalItems = all.size();
        int totalPages = (int) Math.ceil((double) totalItems / Constants.SIZE_OF_PAGE);
        if (page < 1) {
            page = 1;
        }
        int start = (page - 1) * Constants.SIZE_OF_PAGE;
        int end = Math.min(start + Constants.SIZE_OF_PAGE, totalItems);
        List<UserResponse> content = (start < end ? all.subList(start, end) : List.<User>of())
                .stream().map(DtoMapper::toUserResponse).collect(Collectors.toList());

        PageResponse<UserResponse> pageResponse = PageResponse.<UserResponse>builder()
                .content(content)
                .currentPage(page)
                .pageSize(Constants.SIZE_OF_PAGE)
                .totalPages(totalPages)
                .totalItems(totalItems)
                .build();
        return ApiResponse.<PageResponse<UserResponse>>builder().data(pageResponse).build();
    }

    @GetMapping("/{id}")
    public ApiResponse<UserResponse> detail(@PathVariable("id") int id) {
        User user = userService.getById(id);
        if (user == null) {
            throw new AppException(ErrorCode.USER_NOT_FOUND);
        }
        return ApiResponse.<UserResponse>builder().data(DtoMapper.toUserResponse(user)).build();
    }

    @PostMapping
    public ApiResponse<UserResponse> create(@RequestBody UserRequest request) {
        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setMobile(request.getMobile());
        user.setAddress(request.getAddress());
        user.setStatus(true);
        user.setCreateDate(new Date());
        user.setUpdateDate(new Date());

        String roleName = (request.getRoleName() != null && !request.getRoleName().isEmpty())
                ? request.getRoleName() : DEFAULT_ROLE;
        Role role = roleService.getRoleByName(roleName);
        user.addRelationalUserRole(role);

        User saved = userService.saveOrUpdate(user);
        return ApiResponse.<UserResponse>builder()
                .message("Đã thêm user")
                .data(DtoMapper.toUserResponse(saved))
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse<UserResponse> update(@PathVariable("id") int id,
                                            @RequestBody UserRequest request) {
        User user = userService.getById(id);
        if (user == null) {
            throw new AppException(ErrorCode.USER_NOT_FOUND);
        }
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setMobile(request.getMobile());
        user.setAddress(request.getAddress());
        // Chỉ đổi mật khẩu khi có nhập mới
        if (request.getPassword() != null && !request.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        user.setUpdateDate(new Date());

        User saved = userService.saveOrUpdate(user);
        return ApiResponse.<UserResponse>builder()
                .message("Đã cập nhật user")
                .data(DtoMapper.toUserResponse(saved))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable("id") int id) {
        User user = userService.getById(id);
        if (user == null) {
            throw new AppException(ErrorCode.USER_NOT_FOUND);
        }
        user.setStatus(false);
        userService.saveOrUpdate(user);
        return ApiResponse.<Void>builder().message("Đã xóa user").build();
    }
}

package com.project.petshopbackend.controller;

import com.project.petshopbackend.dto.request.LoginRequest;
import com.project.petshopbackend.dto.request.RegisterRequest;
import com.project.petshopbackend.dto.response.LoginResponse;
import com.project.petshopbackend.dto.response.UserResponse;
import com.project.petshopbackend.entity.User;
import com.project.petshopbackend.exception.ApiResponse;
import com.project.petshopbackend.exception.AppException;
import com.project.petshopbackend.exception.ErrorCode;
import com.project.petshopbackend.mapper.DtoMapper;
import com.project.petshopbackend.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ApiResponse<LoginResponse> login(@RequestBody LoginRequest request) {
        return ApiResponse.<LoginResponse>builder()
                .data(authService.login(request))
                .build();
    }

    @PostMapping("/register")
    public ApiResponse<LoginResponse> register(@RequestBody RegisterRequest request) {
        return ApiResponse.<LoginResponse>builder()
                .data(authService.register(request))
                .build();
    }

    @GetMapping("/me")
    public ApiResponse<UserResponse> me() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !(authentication.getPrincipal() instanceof User user)) {
            throw new AppException(ErrorCode.UNAUTHEN);
        }
        return ApiResponse.<UserResponse>builder()
                .data(DtoMapper.toUserResponse(user))
                .build();
    }
}

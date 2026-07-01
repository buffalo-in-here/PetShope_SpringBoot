package com.project.petshopbackend.service;

import com.project.petshopbackend.configuration.security.jwtConfig.JwtProvider;
import com.project.petshopbackend.dto.request.LoginRequest;
import com.project.petshopbackend.dto.request.RegisterRequest;
import com.project.petshopbackend.dto.response.LoginResponse;
import com.project.petshopbackend.entity.Role;
import com.project.petshopbackend.entity.User;
import com.project.petshopbackend.exception.AppException;
import com.project.petshopbackend.exception.ErrorCode;
import com.project.petshopbackend.mapper.DtoMapper;
import com.project.petshopbackend.repository.IUserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Date;

@Service
@Transactional
@RequiredArgsConstructor
public class AuthService {

    private static final String DEFAULT_ROLE = "ROLE_USER";

    private final IUserRepository userRepository;
    private final RoleService roleService;
    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final JwtProvider jwtProvider;

    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByUsernameAndStatusTrue(request.getUsername())
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new AppException(ErrorCode.PASSWORD_NOT_MATCH);
        }

        String token = jwtProvider.generateTokenByUsername(user.getUsername());
        return LoginResponse.builder()
                .token(token)
                .user(DtoMapper.toUserResponse(user))
                .build();
    }

    public LoginResponse register(RegisterRequest request) {
        // Username đã tồn tại?
        if (userRepository.findByUsernameAndStatusTrue(request.getUsername()).isPresent()) {
            throw new AppException(ErrorCode.USERNAME_WAS_REGISTER);
        }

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

        // Gán quyền người dùng bình thường (giống LoginController.register cũ)
        Role role = roleService.getRoleByName(DEFAULT_ROLE);
        user.addRelationalUserRole(role);

        userService.saveOrUpdate(user);

        String token = jwtProvider.generateTokenByUsername(user.getUsername());
        return LoginResponse.builder()
                .token(token)
                .user(DtoMapper.toUserResponse(user))
                .build();
    }
}

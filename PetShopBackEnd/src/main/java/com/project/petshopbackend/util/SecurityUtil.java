package com.project.petshopbackend.util;

import com.project.petshopbackend.entity.User;
import com.project.petshopbackend.exception.AppException;
import com.project.petshopbackend.exception.ErrorCode;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

public final class SecurityUtil {

    private SecurityUtil() {
    }

    /** User đang đăng nhập, hoặc null nếu chưa đăng nhập. */
    public static User getCurrentUserOrNull() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof User user) {
            return user;
        }
        return null;
    }

    /** User đang đăng nhập, ném UNAUTHEN nếu chưa đăng nhập. */
    public static User getCurrentUser() {
        User user = getCurrentUserOrNull();
        if (user == null) {
            throw new AppException(ErrorCode.UNAUTHEN);
        }
        return user;
    }
}

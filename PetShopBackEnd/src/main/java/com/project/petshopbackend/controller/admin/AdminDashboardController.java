package com.project.petshopbackend.controller.admin;

import com.project.petshopbackend.dto.response.DashboardResponse;
import com.project.petshopbackend.exception.ApiResponse;
import com.project.petshopbackend.service.ProductService;
import com.project.petshopbackend.service.SaleOrderService;
import com.project.petshopbackend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;

/**
 * Thống kê dashboard (thay AdminHomeController cũ: /admin/home).
 */
@RestController
@RequestMapping("/api/admin/dashboard")
@RequiredArgsConstructor
public class AdminDashboardController {

    private final UserService userService;
    private final ProductService productService;
    private final SaleOrderService saleOrderService;

    @GetMapping
    public ApiResponse<DashboardResponse> dashboard() {
        int newClient = userService.countNewOfMonuth();
        int newProduct = productService.countNewOfMonuth();
        BigDecimal newTotalPrice = saleOrderService.countNewOfMonuth();
        int totalProduct = productService.findAllActive().size();

        DashboardResponse data = DashboardResponse.builder()
                .newClient(newClient)
                .newProduct(newProduct)
                .newTotalPrice(newTotalPrice)
                .totalProduct(totalProduct)
                .build();
        return ApiResponse.<DashboardResponse>builder().data(data).build();
    }
}

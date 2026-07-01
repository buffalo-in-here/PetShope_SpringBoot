package com.project.petshopbackend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponse {
    private int newClient;      // user mới trong tháng
    private int newProduct;     // product mới trong tháng
    private BigDecimal newTotalPrice; // doanh thu trong tháng
    private int totalProduct;   // tổng product đang active
}

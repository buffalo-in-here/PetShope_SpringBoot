package com.project.petshopbackend.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * Thay cho luồng /place-order cũ: giỏ hàng nay nằm ở client (React),
 * khi đặt hàng client gửi thông tin khách + danh sách sản phẩm.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PlaceOrderRequest {
    private String customerName;
    private String customerMobile;
    private String customerEmail;
    private String customerAddress;
    private List<OrderItemRequest> items;
}

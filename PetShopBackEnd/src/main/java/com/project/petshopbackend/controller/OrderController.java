package com.project.petshopbackend.controller;

import com.project.petshopbackend.dto.request.OrderItemRequest;
import com.project.petshopbackend.dto.request.PlaceOrderRequest;
import com.project.petshopbackend.dto.response.SaleOrderResponse;
import com.project.petshopbackend.entity.Product;
import com.project.petshopbackend.entity.SaleOrder;
import com.project.petshopbackend.entity.SaleOrderProduct;
import com.project.petshopbackend.entity.User;
import com.project.petshopbackend.exception.ApiResponse;
import com.project.petshopbackend.exception.AppException;
import com.project.petshopbackend.exception.ErrorCode;
import com.project.petshopbackend.mapper.DtoMapper;
import com.project.petshopbackend.service.NotificationService;
import com.project.petshopbackend.service.ProductService;
import com.project.petshopbackend.service.SaleOrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Calendar;
import java.util.Date;

/**
 * Đặt hàng (thay /place-order cũ). Giỏ hàng nằm ở client, client gửi danh sách sản phẩm khi đặt.
 */
@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final ProductService productService;
    private final SaleOrderService saleOrderService;
    private final NotificationService notificationService;

    @PostMapping
    public ApiResponse<SaleOrderResponse> placeOrder(@RequestBody PlaceOrderRequest request) {
        // Kiểm tra thông tin bắt buộc (giống CartController.placeOrder cũ)
        if (request.getCustomerName() == null || request.getCustomerName().trim().isEmpty()) {
            throw new AppException(ErrorCode.CUSTOMER_NAME_REQUIRED);
        }
        if (request.getCustomerMobile() == null || request.getCustomerMobile().trim().isEmpty()) {
            throw new AppException(ErrorCode.CUSTOMER_MOBILE_REQUIRED);
        }
        if (request.getItems() == null || request.getItems().isEmpty()) {
            throw new AppException(ErrorCode.CART_EMPTY);
        }

        SaleOrder saleOrder = new SaleOrder();
        BigDecimal total = BigDecimal.ZERO;

        for (OrderItemRequest item : request.getItems()) {
            Product dbProduct = productService.getById(item.getProductId());
            if (dbProduct == null) {
                throw new AppException(ErrorCode.PRODUCT_NOT_FOUND);
            }
            int quantity = item.getQuantity() != null ? item.getQuantity() : 0;

            SaleOrderProduct saleOrderProduct = new SaleOrderProduct();
            saleOrderProduct.setProduct(dbProduct);
            saleOrderProduct.setQuantity(quantity);
            saleOrderProduct.setStatus(true);
            saleOrderProduct.setCreateDate(new Date());
            saleOrder.addRelationalSaleOrderProduct(saleOrderProduct);

            // Tổng tiền tính theo giá gốc, giống cart cũ (cartProduct.price = product.getPrice())
            if (dbProduct.getPrice() != null) {
                total = total.add(dbProduct.getPrice().multiply(BigDecimal.valueOf(quantity)));
            }
        }

        // Mã đơn hàng: mobile + năm + tháng + ngày (giống cũ)
        Calendar cal = Calendar.getInstance();
        String code = request.getCustomerMobile() + cal.get(Calendar.YEAR) + cal.get(Calendar.MONTH) + cal.get(Calendar.DAY_OF_MONTH);
        saleOrder.setCode(code);

        saleOrder.setCustomerName(request.getCustomerName());
        saleOrder.setCustomerMobile(request.getCustomerMobile());
        saleOrder.setCustomerEmail(request.getCustomerEmail());
        saleOrder.setCustomerAddress(request.getCustomerAddress());
        saleOrder.setTotal(total);
        saleOrder.setStatus(true);
        saleOrder.setCreateDate(new Date());

        // Gắn user nếu đã đăng nhập (cũ hardcode id=2; nay dùng user thật nếu có)
        User currentUser = currentUserOrNull();
        if (currentUser != null) {
            saleOrder.setUser(currentUser);
        }

        SaleOrder saved = saleOrderService.saveOrder(saleOrder);

        // Gửi thông báo real-time đến admin
        notificationService.sendToAdmin(
                "ORDER_NEW",
                "Đơn hàng mới",
                "Khách hàng " + saved.getCustomerName() + " vừa đặt đơn hàng #" + saved.getCode(),
                "/api/admin/orders/" + saved.getId()
        );

        return ApiResponse.<SaleOrderResponse>builder()
                .message("Bạn đã đặt hàng thành công, cảm ơn bạn")
                .data(DtoMapper.toSaleOrderResponse(saved))
                .build();
    }

    private User currentUserOrNull() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof User user) {
            return user;
        }
        return null;
    }
}

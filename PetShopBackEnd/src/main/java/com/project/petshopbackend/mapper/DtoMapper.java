package com.project.petshopbackend.mapper;

import com.project.petshopbackend.dto.response.*;
import com.project.petshopbackend.entity.*;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Mapper entity -> response DTO.
 * Lưu ý: chỉ truy cập các association EAGER (category, user, role) hoặc dữ liệu đã được fetch sẵn,
 * không duyệt collection LAZY ở đây để tránh LazyInitializationException ngoài transaction.
 */
public final class DtoMapper {

    private DtoMapper() {
    }

    public static UserResponse toUserResponse(User user) {
        if (user == null) {
            return null;
        }
        List<String> roleNames = user.getRoles() == null ? List.of()
                : user.getRoles().stream().map(Role::getName).collect(Collectors.toList());
        return UserResponse.builder()
                .id(user.getId())
                .username(user.getUsername())
                .name(user.getName())
                .email(user.getEmail())
                .mobile(user.getMobile())
                .address(user.getAddress())
                .status(user.getStatus())
                .roles(roleNames)
                .build();
    }

    public static CategoryResponse toCategoryResponse(Category category) {
        if (category == null) {
            return null;
        }
        return CategoryResponse.builder()
                .id(category.getId())
                .name(category.getName())
                .description(category.getDescription())
                .seo(category.getSeo())
                .status(category.getStatus())
                .build();
    }

    /** Product cho danh sách (không kèm ảnh chi tiết). */
    public static ProductResponse toProductResponse(Product product) {
        if (product == null) {
            return null;
        }
        Category category = product.getCategory();
        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .avatar(product.getAvatar())
                .price(product.getPrice())
                .salePrice(product.getSalePrice())
                .shortDescription(product.getShortDescription())
                .detailDescription(product.getDetailDescription())
                .isHot(product.getIsHot())
                .seo(product.getSeo())
                .status(product.getStatus())
                .categoryId(category != null ? category.getId() : null)
                .categoryName(category != null ? category.getName() : null)
                .avgRating(product.getAvgRating())
                .reviewCount(product.getReviewCount())
                .build();
    }

    /** Product chi tiết (kèm danh sách ảnh đã fetch sẵn). */
    public static ProductResponse toProductResponse(Product product, List<ProductImage> images) {
        ProductResponse response = toProductResponse(product);
        if (response != null && images != null) {
            response.setImages(images.stream().map(DtoMapper::toProductImageResponse).collect(Collectors.toList()));
        }
        return response;
    }

    public static ProductImageResponse toProductImageResponse(ProductImage image) {
        if (image == null) {
            return null;
        }
        return ProductImageResponse.builder()
                .id(image.getId())
                .title(image.getTitle())
                .path(image.getPath())
                .build();
    }

    public static ProductReviewResponse toReviewResponse(ProductReview review) {
        if (review == null) {
            return null;
        }
        User user = review.getUser();
        return ProductReviewResponse.builder()
                .id(review.getId())
                .rating(review.getRating())
                .comment(review.getComment())
                .userName(user != null ? user.getName() : null)
                .createDate(review.getCreateDate())
                .build();
    }

    /** SaleOrder cho danh sách (không kèm items). */
    public static SaleOrderResponse toSaleOrderResponse(SaleOrder order) {
        if (order == null) {
            return null;
        }
        return SaleOrderResponse.builder()
                .id(order.getId())
                .code(order.getCode())
                .total(order.getTotal())
                .customerName(order.getCustomerName())
                .customerMobile(order.getCustomerMobile())
                .customerEmail(order.getCustomerEmail())
                .customerAddress(order.getCustomerAddress())
                .createDate(order.getCreateDate())
                .status(order.getStatus())
                .build();
    }

    /** SaleOrder chi tiết (kèm items đã fetch sẵn). */
    public static SaleOrderResponse toSaleOrderResponse(SaleOrder order, List<SaleOrderProduct> items) {
        SaleOrderResponse response = toSaleOrderResponse(order);
        if (response != null && items != null) {
            response.setItems(items.stream().map(DtoMapper::toSaleOrderProductResponse).collect(Collectors.toList()));
        }
        return response;
    }

    public static SaleOrderProductResponse toSaleOrderProductResponse(SaleOrderProduct item) {
        if (item == null) {
            return null;
        }
        Product product = item.getProduct();
        return SaleOrderProductResponse.builder()
                .id(item.getId())
                .productId(product != null ? product.getId() : null)
                .productName(product != null ? product.getName() : null)
                .quantity(item.getQuantity())
                .price(product != null ? product.getSalePrice() : null)
                .build();
    }
}

package com.project.petshopbackend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductDetailResponse {
    private ProductResponse product;          // kèm images, avgRating, reviewCount
    private List<ProductReviewResponse> reviews;
    private List<ProductResponse> relatedProducts; // sản phẩm cùng danh mục (tối đa 5)
}

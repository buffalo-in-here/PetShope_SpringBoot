package com.project.petshopbackend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductResponse {
    private Integer id;
    private String name;
    private String avatar;
    private BigDecimal price;
    private BigDecimal salePrice;
    private String shortDescription;
    private String detailDescription;
    private Boolean isHot;
    private String seo;
    private Boolean status;
    private Integer categoryId;
    private String categoryName;
    private Double avgRating;
    private Integer reviewCount;
    private List<ProductImageResponse> images; // null ở list, có giá trị ở chi tiết
}

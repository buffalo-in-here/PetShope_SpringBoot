package com.project.petshopbackend.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

/**
 * Dùng cho admin thêm/sửa product. File ảnh (avatar, images) được nhận riêng dưới dạng multipart.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductRequest {
    private Integer id; // null = create
    private String name;
    private BigDecimal price;
    private BigDecimal salePrice;
    private String shortDescription;
    private String detailDescription;
    private Boolean isHot;
    private String seo;
    private Integer categoryId;
}

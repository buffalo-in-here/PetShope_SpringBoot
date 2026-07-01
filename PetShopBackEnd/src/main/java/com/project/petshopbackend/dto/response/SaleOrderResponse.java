package com.project.petshopbackend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SaleOrderResponse {
    private Integer id;
    private String code;
    private BigDecimal total;
    private String customerName;
    private String customerMobile;
    private String customerEmail;
    private String customerAddress;
    private Date createDate;
    private Boolean status;
    private List<SaleOrderProductResponse> items; // null ở list, có giá trị ở chi tiết
}

package com.project.petshopbackend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.util.Date;

@Entity
@Table(name = "tbl_sale_order_product")
@Getter
@Setter
public class SaleOrderProduct extends BaseEntity {
	@Column(name = "quantity", nullable = true)
	private Integer quantity;

	@Column(name = "description", length = 500, nullable = true)
	private String description;

	// Mapping many-to-one: tbl_sale_order_product-to-tbl_product
	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "product_id")
	private Product product;

	// Mapping many-to-one: tbl_sale_order_product-to-tbl_sale_order
	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "sale_order_id")

	private SaleOrder saleOrder;

	public SaleOrderProduct() {
		super();
	}

	public SaleOrderProduct(Integer id, Date createDate, Date updateDate, Boolean status, Integer quantity,
			String description, Product product, SaleOrder saleOrder) {
		super(id, createDate, updateDate, status);
		this.quantity = quantity;
		this.description = description;
		this.product = product;
		this.saleOrder = saleOrder;
	}
}

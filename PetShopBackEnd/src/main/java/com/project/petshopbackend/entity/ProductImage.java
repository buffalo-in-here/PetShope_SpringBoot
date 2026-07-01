package com.project.petshopbackend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.util.Date;

@Entity
@Table(name = "tbl_product_image")
@Getter
@Setter
public class ProductImage extends BaseEntity {
	
	@Column(name = "title", length = 500, nullable = true)
	private String title;

	@Column(name = "path", length = 300, nullable = true)
	private String path; // luu path cua image

	// Mapping many-to-one: tbl_product_image-to-tbl_product
	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "product_id")
	private Product product;

	public ProductImage() {
		super();
	}

	public ProductImage(Integer id, Date createDate, Date updateDate, Boolean status, String title, String path,
			Product product) {
		super(id, createDate, updateDate, status);
		this.title = title;
		this.path = path;
		this.product = product;
	}
}

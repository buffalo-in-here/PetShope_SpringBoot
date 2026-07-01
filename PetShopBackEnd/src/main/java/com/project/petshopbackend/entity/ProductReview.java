package com.project.petshopbackend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.util.Date;

@Entity
@Table(name = "tbl_product_review")
@Getter
@Setter
public class ProductReview extends BaseEntity {

	@Column(name = "rating", nullable = false)
	private Integer rating; // 1-5 stars

	@Column(name = "comment", length = 1000, nullable = true)
	private String comment;

	// Mapping many-to-one: tbl_product_review-to-tbl_product
	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "product_id")
	private Product product;

	// Mapping many-to-one: tbl_product_review-to-tbl_user
	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "user_id")
	private User user;

	public ProductReview() {
		super();
	}

	public ProductReview(Integer id, Date createDate, Date updateDate, Boolean status, Integer rating,
			String comment, Product product, User user) {
		super(id, createDate, updateDate, status);
		this.rating = rating;
		this.comment = comment;
		this.product = product;
		this.user = user;
	}
}

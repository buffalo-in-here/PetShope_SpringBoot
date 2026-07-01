package com.project.petshopbackend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "tbl_product")
@Getter
@Setter
public class Product extends BaseEntity {

	@Column(name = "name", length = 300, nullable = false)
	private String name;

	@Column(name = "avatar", length = 300, nullable = true)
	private String avatar;

	@Column(name = "price", nullable = true)
	private BigDecimal price;

	@Column(name = "sale_price", nullable = true)
	private BigDecimal salePrice;

	@Column(name = "short_description", length = 500, nullable = true)
	private String shortDescription;

	@Column(name = "detail_description", nullable = true)
	private String detailDescription;

	@Column(name = "is_hot", nullable = true)
	private Boolean isHot = Boolean.FALSE;

	@Column(name = "seo", length = 1000, nullable = true)
	private String seo;

	// Transient fields for display (not persisted in database)
	private transient Double avgRating;
	private transient Integer reviewCount;

//-----------Mapping many-to-one: product-to-category------------------
	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "category_id")
	private Category category;

//----------------Mapping one-to-many: tbl_product-to-tbl_product_image-------------------------------------------
	@OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY, mappedBy = "product")
	private Set<ProductImage> productImages = new HashSet<ProductImage>();

	// Add and remove elements in relational product-image list
	public void addRelationalProductImage(ProductImage productImage) {
		productImages.add(productImage);
		productImage.setProduct(this);
	}
//
	public void removeRelationalProductImage(ProductImage productImage) {
		productImages.remove(productImage);
		productImage.setProduct(null);
	}
	
//----------------Mapping one-to-many: tbl_product-to-tbl_product_image-------------------------------------------
	@OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY, mappedBy = "product")
	private Set<SaleOrderProduct> saleOrderProducts = new HashSet<SaleOrderProduct>();

	// Add and remove elements in relational product-image list
	public void addRelationalSaleOrderProduct(SaleOrderProduct saleOrderProduct) {
		saleOrderProducts.add(saleOrderProduct);
		saleOrderProduct.setProduct(this);
	}

	public void removeRelationalSaleOrderProduct(SaleOrderProduct saleOrderProduct) {
		saleOrderProducts.remove(saleOrderProduct);
		saleOrderProduct.setProduct(null);
	}
	
//----------------Mapping one-to-many: tbl_product-to-tbl_product_review-------------------------------------------
	@OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY, mappedBy = "product")
	private Set<ProductReview> productReviews = new HashSet<ProductReview>();

	// Add and remove elements in relational product-review list
	public void addRelationalProductReview(ProductReview productReview) {
		productReviews.add(productReview);
		productReview.setProduct(this);
	}

	public void removeRelationalProductReview(ProductReview productReview) {
		productReviews.remove(productReview);
		productReview.setProduct(null);
	}
	
	//-----------------Mapping many-to-one: tbl_product-to-tbl_user (for create product)----------------------------	
		@ManyToOne(fetch = FetchType.EAGER)
		@JoinColumn(name = "create_by")
		private User userCreateProduct;

	//----------------Mapping many-to-one: tbl_product-to-tbl_user (for update product)-------------------------------
		@ManyToOne(fetch = FetchType.EAGER)
		@JoinColumn(name = "update_by")
		private User userUpdateProduct;
	
	public Product() {
		super();
	}
}

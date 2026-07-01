package com.project.petshopbackend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "tbl_category")
@Getter
@Setter
public class Category extends BaseEntity {

	@Column(name = "name", length = 300, nullable = false)
	private String name;

	@Column(name = "description", length = 500, nullable = true)
	private String description;

	@Column(name = "seo", length = 1000, nullable = true)
	private String seo;

//---------Mapping one-to-many: tbl_category-to-tbl_product-----------	
	@OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY, mappedBy = "category")
	private Set<Product> products = new HashSet<Product>();

	// Methods add and remove elements in relational product list
	public void addRelationalProduct(Product product) {
		products.add(product);
		product.setCategory(this);
	}

	public void removeRelationalProduct(Product product) {
		products.remove(product);
		product.setCategory(null);
	}
//------------------------------------------------------------------------------

//-----------Mapping many-to-one: product-to-category------------------
	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "create_by")
	private User userCreateCategory;

//-----------Mapping many-to-one: product-to-category------------------
	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "update_by")
	private User userUpdateCategory;

	public Category() {
		super();
	}
}

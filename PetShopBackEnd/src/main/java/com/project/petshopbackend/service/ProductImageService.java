package com.project.petshopbackend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.project.petshopbackend.entity.ProductImage;
import com.project.petshopbackend.repository.IProductImageRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductImageService {

	private final IProductImageRepository productImageRepository;

	public List<ProductImage> getProductImagesByProductId(int productId) {
		return productImageRepository.findByProduct_Id(productId);
	}
}

package com.project.petshopbackend.repository;

import com.project.petshopbackend.entity.ProductImage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IProductImageRepository extends JpaRepository<ProductImage, Integer> {

    List<ProductImage> findByProduct_Id(int productId);
}

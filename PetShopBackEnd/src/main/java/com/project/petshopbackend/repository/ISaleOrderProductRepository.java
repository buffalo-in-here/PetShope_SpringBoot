package com.project.petshopbackend.repository;

import com.project.petshopbackend.entity.SaleOrderProduct;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ISaleOrderProductRepository extends JpaRepository<SaleOrderProduct, Integer> {

    List<SaleOrderProduct> findBySaleOrder_Id(int saleOrderId);
}

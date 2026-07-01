package com.project.petshopbackend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.project.petshopbackend.entity.SaleOrderProduct;
import com.project.petshopbackend.repository.ISaleOrderProductRepository;

import jakarta.transaction.Transactional;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
public class SaleOrderProductService {

	private final ISaleOrderProductRepository saleOrderProductRepository;

	public List<SaleOrderProduct> findAll() {
		return saleOrderProductRepository.findAll();
	}

	public SaleOrderProduct getById(int id) {
		Optional<SaleOrderProduct> opt = saleOrderProductRepository.findById(id);
		return opt.orElse(null);
	}

	public SaleOrderProduct saveOrUpdate(SaleOrderProduct entity) {
		return saleOrderProductRepository.save(entity);
	}

	public void deleteById(int id) {
		saleOrderProductRepository.deleteById(id);
	}

	public List<SaleOrderProduct> getBySaleOrderId(int saleOrderId) {
		return saleOrderProductRepository.findBySaleOrder_Id(saleOrderId);
	}
}

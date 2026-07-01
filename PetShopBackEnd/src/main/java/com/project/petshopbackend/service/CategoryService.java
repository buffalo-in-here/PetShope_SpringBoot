package com.project.petshopbackend.service;

import com.project.petshopbackend.entity.Category;
import com.project.petshopbackend.repository.ICategoryRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
public class CategoryService {

	private final ICategoryRepository categoryRepository;

	public List<Category> findAll() {
		return categoryRepository.findAll();
	}

	public Category getById(int id) {
		Optional<Category> opt = categoryRepository.findById(id);
		return opt.orElse(null);
	}

	public Category saveOrUpdate(Category category) {
		return categoryRepository.save(category);
	}

	public List<Category> findAllActive() {
		return categoryRepository.findByStatusTrue();
	}

	@Transactional
	public void deleteCategoryById(int categoryId) {
		categoryRepository.deleteById(categoryId);
	}
}

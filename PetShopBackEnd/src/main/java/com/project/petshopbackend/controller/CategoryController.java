package com.project.petshopbackend.controller;

import com.project.petshopbackend.dto.response.CategoryResponse;
import com.project.petshopbackend.exception.ApiResponse;
import com.project.petshopbackend.mapper.DtoMapper;
import com.project.petshopbackend.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

/**
 * API public cho danh mục (dùng cho menu/filter ở frontend).
 */
@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    @GetMapping
    public ApiResponse<List<CategoryResponse>> list() {
        List<CategoryResponse> data = categoryService.findAllActive().stream()
                .map(DtoMapper::toCategoryResponse)
                .collect(Collectors.toList());
        return ApiResponse.<List<CategoryResponse>>builder().data(data).build();
    }
}

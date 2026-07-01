package com.project.petshopbackend.controller.admin;

import com.project.petshopbackend.dto.request.CategoryRequest;
import com.project.petshopbackend.dto.response.CategoryResponse;
import com.project.petshopbackend.dto.response.PageResponse;
import com.project.petshopbackend.entity.Category;
import com.project.petshopbackend.entity.User;
import com.project.petshopbackend.exception.ApiResponse;
import com.project.petshopbackend.exception.AppException;
import com.project.petshopbackend.exception.ErrorCode;
import com.project.petshopbackend.mapper.DtoMapper;
import com.project.petshopbackend.service.CategoryService;
import com.project.petshopbackend.util.Constants;
import com.project.petshopbackend.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Quản lý danh mục (thay CategoryController cũ: /admin/category/*).
 */
@RestController
@RequestMapping("/api/admin/categories")
@RequiredArgsConstructor
public class AdminCategoryController {

    private final CategoryService categoryService;

    @GetMapping
    public ApiResponse<PageResponse<CategoryResponse>> list(
            @RequestParam(name = "page", defaultValue = "1") int page) {

        List<Category> all = categoryService.findAllActive();
        int totalItems = all.size();
        int totalPages = (int) Math.ceil((double) totalItems / Constants.SIZE_OF_PAGE);
        if (page < 1) {
            page = 1;
        }
        int start = (page - 1) * Constants.SIZE_OF_PAGE;
        int end = Math.min(start + Constants.SIZE_OF_PAGE, totalItems);
        List<CategoryResponse> content = (start < end ? all.subList(start, end) : List.<Category>of())
                .stream().map(DtoMapper::toCategoryResponse).collect(Collectors.toList());

        PageResponse<CategoryResponse> pageResponse = PageResponse.<CategoryResponse>builder()
                .content(content)
                .currentPage(page)
                .pageSize(Constants.SIZE_OF_PAGE)
                .totalPages(totalPages)
                .totalItems(totalItems)
                .build();
        return ApiResponse.<PageResponse<CategoryResponse>>builder().data(pageResponse).build();
    }

    @GetMapping("/{id}")
    public ApiResponse<CategoryResponse> detail(@PathVariable("id") int id) {
        Category category = categoryService.getById(id);
        if (category == null) {
            throw new AppException(ErrorCode.CATEGORY_NOT_FOUND);
        }
        return ApiResponse.<CategoryResponse>builder().data(DtoMapper.toCategoryResponse(category)).build();
    }

    @PostMapping
    public ApiResponse<CategoryResponse> create(@RequestBody CategoryRequest request) {
        User current = SecurityUtil.getCurrentUser();

        Category category = new Category();
        category.setName(request.getName());
        category.setDescription(request.getDescription());
        category.setSeo(request.getSeo());
        category.setStatus(true);
        category.setCreateDate(new Date());
        category.setUpdateDate(new Date());
        category.setUserCreateCategory(current);
        category.setUserUpdateCategory(current);

        Category saved = categoryService.saveOrUpdate(category);
        return ApiResponse.<CategoryResponse>builder()
                .message("Đã thêm danh mục")
                .data(DtoMapper.toCategoryResponse(saved))
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse<CategoryResponse> update(@PathVariable("id") int id,
                                                @RequestBody CategoryRequest request) {
        Category category = categoryService.getById(id);
        if (category == null) {
            throw new AppException(ErrorCode.CATEGORY_NOT_FOUND);
        }
        category.setName(request.getName());
        category.setDescription(request.getDescription());
        category.setSeo(request.getSeo());
        category.setUpdateDate(new Date());
        category.setUserUpdateCategory(SecurityUtil.getCurrentUser());

        Category saved = categoryService.saveOrUpdate(category);
        return ApiResponse.<CategoryResponse>builder()
                .message("Đã cập nhật danh mục")
                .data(DtoMapper.toCategoryResponse(saved))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable("id") int id) {
        Category category = categoryService.getById(id);
        if (category == null) {
            throw new AppException(ErrorCode.CATEGORY_NOT_FOUND);
        }
        category.setStatus(false);
        categoryService.saveOrUpdate(category);
        return ApiResponse.<Void>builder().message("Đã xóa danh mục").build();
    }
}

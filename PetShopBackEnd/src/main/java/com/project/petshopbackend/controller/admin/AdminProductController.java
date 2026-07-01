package com.project.petshopbackend.controller.admin;

import com.project.petshopbackend.dto.SearchModel;
import com.project.petshopbackend.dto.request.ProductRequest;
import com.project.petshopbackend.dto.response.PageResponse;
import com.project.petshopbackend.dto.response.ProductResponse;
import com.project.petshopbackend.entity.Category;
import com.project.petshopbackend.entity.Product;
import com.project.petshopbackend.entity.User;
import com.project.petshopbackend.exception.ApiResponse;
import com.project.petshopbackend.exception.AppException;
import com.project.petshopbackend.exception.ErrorCode;
import com.project.petshopbackend.mapper.DtoMapper;
import com.project.petshopbackend.service.CategoryService;
import com.project.petshopbackend.service.ProductImageService;
import com.project.petshopbackend.service.ProductService;
import com.project.petshopbackend.util.Constants;
import com.project.petshopbackend.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 * Quản lý sản phẩm (thay ProductController cũ: /admin/product/*). Ảnh nhận qua multipart.
 */
@RestController
@RequestMapping("/api/admin/products")
@RequiredArgsConstructor
public class AdminProductController {

    private final ProductService productService;
    private final CategoryService categoryService;
    private final ProductImageService productImageService;

    @GetMapping
    public ApiResponse<PageResponse<ProductResponse>> list(
            @RequestParam(name = "status", defaultValue = "2") int status,
            @RequestParam(name = "categoryId", defaultValue = "0") int categoryId,
            @RequestParam(name = "keyword", required = false) String keyword,
            @RequestParam(name = "beginDate", required = false) String beginDate,
            @RequestParam(name = "endDate", required = false) String endDate,
            @RequestParam(name = "page", defaultValue = "1") int page) {

        SearchModel search = new SearchModel();
        search.setStatus(status);
        search.setCategoryId(categoryId);
        search.setKeyword(keyword);
        search.setBeginDate(beginDate);
        search.setEndDate(endDate);

        List<Product> all = productService.searchProduct(search);
        int totalItems = all.size();
        int totalPages = (int) Math.ceil((double) totalItems / Constants.SIZE_OF_PAGE);
        if (page < 1) {
            page = 1;
        }

        int start = (page - 1) * Constants.SIZE_OF_PAGE;
        List<ProductResponse> content = new ArrayList<>();
        int count = 0;
        while (start < totalItems && count < Constants.SIZE_OF_PAGE) {
            content.add(DtoMapper.toProductResponse(all.get(start)));
            start++;
            count++;
        }

        PageResponse<ProductResponse> pageResponse = PageResponse.<ProductResponse>builder()
                .content(content)
                .currentPage(page)
                .pageSize(Constants.SIZE_OF_PAGE)
                .totalPages(totalPages)
                .totalItems(totalItems)
                .build();
        return ApiResponse.<PageResponse<ProductResponse>>builder().data(pageResponse).build();
    }

    @GetMapping("/{id}")
    public ApiResponse<ProductResponse> detail(@PathVariable("id") int id) {
        Product product = productService.getById(id);
        if (product == null) {
            throw new AppException(ErrorCode.PRODUCT_NOT_FOUND);
        }
        return ApiResponse.<ProductResponse>builder()
                .data(DtoMapper.toProductResponse(product, productImageService.getProductImagesByProductId(id)))
                .build();
    }

    @PostMapping
    public ApiResponse<ProductResponse> create(
            @ModelAttribute ProductRequest request,
            @RequestParam(name = "avatarFile", required = false) MultipartFile avatarFile,
            @RequestParam(name = "imageFiles", required = false) MultipartFile[] imageFiles) throws IOException {

        User current = SecurityUtil.getCurrentUser();

        Product product = new Product();
        applyRequest(product, request);
        product.setStatus(true);
        product.setCreateDate(new Date());
        product.setUpdateDate(new Date());
        product.setUserCreateProduct(current);
        product.setUserUpdateProduct(current);

        Product saved = productService.saveAddProduct(product, avatarFile, imageFiles);
        return ApiResponse.<ProductResponse>builder()
                .message("Đã thêm sản phẩm")
                .data(DtoMapper.toProductResponse(saved))
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse<ProductResponse> update(
            @PathVariable("id") int id,
            @ModelAttribute ProductRequest request,
            @RequestParam(name = "avatarFile", required = false) MultipartFile avatarFile,
            @RequestParam(name = "imageFiles", required = false) MultipartFile[] imageFiles) throws IOException {

        Product product = productService.getById(id);
        if (product == null) {
            throw new AppException(ErrorCode.PRODUCT_NOT_FOUND);
        }
        applyRequest(product, request);
        product.setUpdateDate(new Date());
        product.setUserUpdateProduct(SecurityUtil.getCurrentUser());

        Product saved = productService.saveEditProduct(product, avatarFile, imageFiles);
        return ApiResponse.<ProductResponse>builder()
                .message("Đã cập nhật sản phẩm")
                .data(DtoMapper.toProductResponse(saved))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable("id") int id) {
        Product product = productService.getById(id);
        if (product == null) {
            throw new AppException(ErrorCode.PRODUCT_NOT_FOUND);
        }
        product.setStatus(false);
        productService.saveOrUpdate(product);
        return ApiResponse.<Void>builder().message("Đã xóa sản phẩm").build();
    }

    private void applyRequest(Product product, ProductRequest request) {
        product.setName(request.getName());
        product.setPrice(request.getPrice());
        product.setSalePrice(request.getSalePrice());
        product.setShortDescription(request.getShortDescription());
        product.setDetailDescription(request.getDetailDescription());
        product.setIsHot(request.getIsHot() != null ? request.getIsHot() : Boolean.FALSE);
        product.setSeo(request.getSeo());

        if (request.getCategoryId() != null) {
            Category category = categoryService.getById(request.getCategoryId());
            if (category == null) {
                throw new AppException(ErrorCode.CATEGORY_NOT_FOUND);
            }
            product.setCategory(category);
        }
    }
}

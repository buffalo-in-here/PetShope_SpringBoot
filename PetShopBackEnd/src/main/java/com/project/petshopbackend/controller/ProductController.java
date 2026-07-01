package com.project.petshopbackend.controller;

import com.project.petshopbackend.dto.request.ReviewRequest;
import com.project.petshopbackend.dto.response.*;
import com.project.petshopbackend.entity.Product;
import com.project.petshopbackend.entity.ProductImage;
import com.project.petshopbackend.entity.ProductReview;
import com.project.petshopbackend.entity.User;
import com.project.petshopbackend.exception.ApiResponse;
import com.project.petshopbackend.exception.AppException;
import com.project.petshopbackend.exception.ErrorCode;
import com.project.petshopbackend.mapper.DtoMapper;
import com.project.petshopbackend.service.ProductImageService;
import com.project.petshopbackend.service.ProductReviewService;
import com.project.petshopbackend.service.ProductService;
import com.project.petshopbackend.service.NotificationService;
import com.project.petshopbackend.util.Constants;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * API public cho sản phẩm + đánh giá (thay HomeController cũ: /index, /product-detail, /product-review/add).
 */
@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;
    private final ProductReviewService productReviewService;
    private final ProductImageService productImageService;
    private final NotificationService notificationService;

    @GetMapping
    public ApiResponse<PageResponse<ProductResponse>> list(
            @RequestParam(name = "page", defaultValue = "1") int page,
            @RequestParam(name = "keyWord", defaultValue = "") String keyWord,
            @RequestParam(name = "beginPrice", defaultValue = "") String beginPrice,
            @RequestParam(name = "endPrice", defaultValue = "") String endPrice,
            @RequestParam(name = "categoryId", defaultValue = "0") int categoryId,
            @RequestParam(name = "sortBy", defaultValue = "newest") String sortBy,
            @RequestParam(name = "minRating", defaultValue = "0") int minRating) {

        List<Product> allProducts = productService.searchProductByUser(categoryId, keyWord, beginPrice, endPrice);

        // Gắn rating cho từng sản phẩm
        for (Product p : allProducts) {
            p.setAvgRating(productReviewService.getAverageRating(p.getId()));
            p.setReviewCount(productReviewService.getReviewCount(p.getId()));
        }

        // Lọc theo minRating + sắp xếp
        allProducts = sortProducts(allProducts, sortBy, minRating);

        int totalItems = allProducts.size();
        int totalPages = (int) Math.ceil((double) totalItems / Constants.SIZE_OF_BIG_PAGE);
        if (page < 1) {
            page = 1;
        }

        int start = (page - 1) * Constants.SIZE_OF_BIG_PAGE;
        List<ProductResponse> content = new ArrayList<>();
        int count = 0;
        while (start < totalItems && count < Constants.SIZE_OF_BIG_PAGE) {
            content.add(DtoMapper.toProductResponse(allProducts.get(start)));
            start++;
            count++;
        }

        PageResponse<ProductResponse> pageResponse = PageResponse.<ProductResponse>builder()
                .content(content)
                .currentPage(page)
                .pageSize(Constants.SIZE_OF_BIG_PAGE)
                .totalPages(totalPages)
                .totalItems(totalItems)
                .build();

        return ApiResponse.<PageResponse<ProductResponse>>builder().data(pageResponse).build();
    }

    @GetMapping("/{id}")
    public ApiResponse<ProductDetailResponse> detail(@PathVariable("id") int id) {
        Product product = productService.getById(id);
        if (product == null) {
            throw new AppException(ErrorCode.PRODUCT_NOT_FOUND);
        }

        List<ProductImage> images = productImageService.getProductImagesByProductId(id);
        List<ProductReview> reviews = productReviewService.getReviewsByProductId(id);

        Double avgRating = productReviewService.getAverageRating(id);
        Integer reviewCount = productReviewService.getReviewCount(id);
        product.setAvgRating(avgRating != null ? avgRating : 0.0);
        product.setReviewCount(reviewCount != null ? reviewCount : 0);

        // Sản phẩm liên quan cùng danh mục (tối đa 5), giống productHot cũ
        List<ProductResponse> related = new ArrayList<>();
        if (product.getCategory() != null) {
            List<Product> sameCategory = productService.searchByCategoryId(product.getCategory().getId());
            int limit = Math.min(5, sameCategory.size());
            for (int i = 0; i < limit; i++) {
                related.add(DtoMapper.toProductResponse(sameCategory.get(i)));
            }
        }

        ProductDetailResponse detail = ProductDetailResponse.builder()
                .product(DtoMapper.toProductResponse(product, images))
                .reviews(reviews.stream().map(DtoMapper::toReviewResponse).collect(Collectors.toList()))
                .relatedProducts(related)
                .build();

        return ApiResponse.<ProductDetailResponse>builder().data(detail).build();
    }

    @GetMapping("/{id}/reviews")
    public ApiResponse<List<ProductReviewResponse>> reviews(@PathVariable("id") int id) {
        List<ProductReviewResponse> data = productReviewService.getReviewsByProductId(id).stream()
                .map(DtoMapper::toReviewResponse)
                .collect(Collectors.toList());
        return ApiResponse.<List<ProductReviewResponse>>builder().data(data).build();
    }

    @PostMapping("/{id}/reviews")
    public ApiResponse<ProductReviewResponse> addReview(@PathVariable("id") int id,
                                                        @RequestBody ReviewRequest request) {
        User user = currentUser();

        Product product = productService.getById(id);
        if (product == null) {
            throw new AppException(ErrorCode.PRODUCT_NOT_FOUND);
        }
        if (request.getRating() == null || request.getRating() < 1 || request.getRating() > 5) {
            throw new AppException(ErrorCode.INVALID_RATING);
        }

        ProductReview review = productReviewService.createReview(product, user, request.getRating(), request.getComment());

        // Gửi thông báo real-time đến admin
        notificationService.sendToAdmin(
                "FEEDBACK",
                "Đánh giá sản phẩm mới",
                user.getUsername() + " đã đánh giá sản phẩm " + product.getName() + " (" + request.getRating() + " sao)",
                "/api/products/" + id
        );

        return ApiResponse.<ProductReviewResponse>builder()
                .data(DtoMapper.toReviewResponse(review))
                .build();
    }

    private User currentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !(authentication.getPrincipal() instanceof User user)) {
            throw new AppException(ErrorCode.UNAUTHEN);
        }
        return user;
    }

    /** Lọc theo minRating rồi sắp xếp - port từ HomeController.sortProducts cũ. */
    private List<Product> sortProducts(List<Product> products, String sortBy, int minRating) {
        List<Product> filtered = new ArrayList<>();
        for (Product p : products) {
            Double avgRating = productReviewService.getAverageRating(p.getId());
            if (avgRating == null) {
                avgRating = 0.0;
            }
            if (avgRating >= minRating) {
                filtered.add(p);
            }
        }

        switch (sortBy) {
            case "price_low":
                filtered.sort((p1, p2) -> p1.getPrice().compareTo(p2.getPrice()));
                break;
            case "price_high":
                filtered.sort((p1, p2) -> p2.getPrice().compareTo(p1.getPrice()));
                break;
            case "name_az":
                filtered.sort((p1, p2) -> p1.getName().compareToIgnoreCase(p2.getName()));
                break;
            case "rating_high":
                filtered.sort((p1, p2) -> {
                    Double r1 = productReviewService.getAverageRating(p1.getId());
                    Double r2 = productReviewService.getAverageRating(p2.getId());
                    if (r1 == null) {
                        r1 = 0.0;
                    }
                    if (r2 == null) {
                        r2 = 0.0;
                    }
                    return r2.compareTo(r1);
                });
                break;
            case "newest":
            default:
                filtered.sort((p1, p2) -> p2.getCreateDate().compareTo(p1.getCreateDate()));
                break;
        }
        return filtered;
    }
}

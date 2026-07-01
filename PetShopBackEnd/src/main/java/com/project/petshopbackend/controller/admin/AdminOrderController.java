package com.project.petshopbackend.controller.admin;

import com.project.petshopbackend.dto.response.PageResponse;
import com.project.petshopbackend.dto.response.SaleOrderResponse;
import com.project.petshopbackend.entity.SaleOrder;
import com.project.petshopbackend.exception.ApiResponse;
import com.project.petshopbackend.exception.AppException;
import com.project.petshopbackend.exception.ErrorCode;
import com.project.petshopbackend.mapper.DtoMapper;
import com.project.petshopbackend.service.SaleOrderProductService;
import com.project.petshopbackend.service.SaleOrderService;
import com.project.petshopbackend.util.Constants;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Quản lý đơn hàng (thay SaleOrderController cũ: /admin/order/list, /admin/order/delete).
 */
@RestController
@RequestMapping("/api/admin/orders")
@RequiredArgsConstructor
public class AdminOrderController {

    private final SaleOrderService saleOrderService;
    private final SaleOrderProductService saleOrderProductService;

    @GetMapping
    public ApiResponse<PageResponse<SaleOrderResponse>> list(
            @RequestParam(name = "page", defaultValue = "1") int page) {

        List<SaleOrder> all = saleOrderService.findAllActive();
        int totalItems = all.size();
        int totalPages = (int) Math.ceil((double) totalItems / Constants.SIZE_OF_PAGE);
        if (page < 1) {
            page = 1;
        }

        int start = (page - 1) * Constants.SIZE_OF_PAGE;
        int end = Math.min(start + Constants.SIZE_OF_PAGE, totalItems);
        List<SaleOrderResponse> content = (start < end ? all.subList(start, end) : List.<SaleOrder>of())
                .stream().map(DtoMapper::toSaleOrderResponse).collect(Collectors.toList());

        PageResponse<SaleOrderResponse> pageResponse = PageResponse.<SaleOrderResponse>builder()
                .content(content)
                .currentPage(page)
                .pageSize(Constants.SIZE_OF_PAGE)
                .totalPages(totalPages)
                .totalItems(totalItems)
                .build();

        return ApiResponse.<PageResponse<SaleOrderResponse>>builder().data(pageResponse).build();
    }

    @GetMapping("/{id}")
    public ApiResponse<SaleOrderResponse> detail(@PathVariable("id") int id) {
        SaleOrder order = saleOrderService.getById(id);
        if (order == null) {
            throw new AppException(ErrorCode.ORDER_NOT_FOUND);
        }
        return ApiResponse.<SaleOrderResponse>builder()
                .data(DtoMapper.toSaleOrderResponse(order, saleOrderProductService.getBySaleOrderId(id)))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable("id") int id) {
        SaleOrder order = saleOrderService.getById(id);
        if (order == null) {
            throw new AppException(ErrorCode.ORDER_NOT_FOUND);
        }
        order.setStatus(false);
        saleOrderService.saveOrUpdate(order);
        return ApiResponse.<Void>builder().message("Đã xóa đơn hàng").build();
    }
}

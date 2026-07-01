package com.project.petshopbackend.controller;

import com.project.petshopbackend.exception.ApiResponse;
import com.project.petshopbackend.service.FileUploadService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

/**
 * Controller xử lý tải lên tệp tin của hệ thống.
 */
@Tag(name = "File Upload", description = "API tải tệp tin (ảnh, tài liệu,...) lên máy chủ")
@RestController
@RequestMapping("/api/upload")
public class FileUploadController {

    @Autowired
    private FileUploadService fileUploadService;

    /**
     * Tải một tệp tin lên máy chủ.
     *
     * @param file      Tệp tin gửi lên (multipart/form-data).
     * @param subFolder Thư mục con muốn lưu (tuỳ chọn).
     */
    @Operation(
            summary = "Upload tệp tin",
            description = "Tải một tệp tin (ảnh, v.v.) lên máy chủ và nhận về URL truy cập tĩnh"
    )
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ApiResponse<String> uploadFile(
            @Parameter(
                    description = "Tệp tin cần tải lên",
                    required = true,
                    content = @Content(mediaType = MediaType.MULTIPART_FORM_DATA_VALUE,
                            schema = @Schema(type = "string", format = "binary"))
            )
            @RequestPart("file") MultipartFile file,

            @Parameter(description = "Thư mục con lưu trữ (product / chat / contact,...). Bỏ trống = lưu ở thư mục gốc.")
            @RequestParam(value = "subFolder", required = false) String subFolder) throws IOException {

        String fileUrl = fileUploadService.uploadFile(file, subFolder);

        return ApiResponse.<String>builder()
                .message("Tải tệp tin lên thành công!")
                .data(fileUrl)
                .build();
    }
}

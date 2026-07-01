package com.project.petshopbackend.service;

import com.project.petshopbackend.configuration.UploadPathConfig;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.UUID;

/**
 * Service xử lý tải tệp tin lên máy chủ, lưu trữ tại thư mục upload dùng chung.
 */
@Service
public class FileUploadService {

    @Autowired
    private UploadPathConfig uploadPathConfig;

    /**
     * Tải tệp tin lên thư mục upload và trả về đường dẫn URL để truy cập tĩnh.
     * Tên file được tạo theo định dạng: {uuid}_{tên-gốc} để tránh trùng lặp.
     *
     * @param file      File từ client gửi lên.
     * @param subFolder Thư mục con bổ sung (ví dụ: "product", "chat", "contact" hoặc null).
     * @return Đường dẫn URL tĩnh phục vụ (ví dụ: "/upload/product/a1b2c3_hinh-anh.png").
     */
    public String uploadFile(MultipartFile file, String subFolder) throws IOException {
        if (file == null || file.isEmpty() || file.getOriginalFilename() == null) {
            throw new IllegalArgumentException("File không hợp lệ hoặc trống");
        }

        // Tạo tên file unique: uuid + tên gốc (khoảng trắng đổi thành dấu gạch)
        String originalName = file.getOriginalFilename()
                .trim()
                .replaceAll("\\s+", "-");  // thay khoảng trắng bằng dấu gạch ngang
        String uniqueFileName = UUID.randomUUID().toString().substring(0, 8) + "_" + originalName;

        // Đường dẫn thư mục gốc
        String baseUploadPath = uploadPathConfig.getUploadPath();
        File destDir;

        // Nếu chỉ định thư mục con (ví dụ: "product")
        if (subFolder != null && !subFolder.trim().isEmpty()) {
            destDir = new File(baseUploadPath, subFolder.trim());
        } else {
            destDir = new File(baseUploadPath);
        }

        // Tạo thư mục nếu chưa tồn tại
        if (!destDir.exists()) {
            destDir.mkdirs();
        }

        File destFile = new File(destDir, uniqueFileName);
        file.transferTo(destFile);

        // Trả về đường dẫn để truy cập qua WebMvc Resource Handler (/upload/**)
        if (subFolder != null && !subFolder.trim().isEmpty()) {
            return "/upload/" + subFolder.trim() + "/" + uniqueFileName;
        }
        return "/upload/" + uniqueFileName;
    }
}

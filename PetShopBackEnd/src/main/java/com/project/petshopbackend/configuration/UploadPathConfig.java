package com.project.petshopbackend.configuration;

import java.io.File;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

/**
 * Cấu hình đường dẫn upload dùng thư mục tương đối (từ thư mục gốc project).
 */
@Configuration
public class UploadPathConfig {

	@Value("${pet.upload.dir:uploads}")
	private String uploadDir;

	/**
	 * Đường dẫn đầy đủ tới thư mục upload (tương đối từ thư mục cha của dự án).
	 */
	public String getUploadPath() {
		File parentDir = new File(System.getProperty("user.dir")).getParentFile();
		return new File(parentDir, uploadDir).getAbsolutePath() + File.separator;
	}

	public String getUploadDir() {
		return uploadDir;
	}
}

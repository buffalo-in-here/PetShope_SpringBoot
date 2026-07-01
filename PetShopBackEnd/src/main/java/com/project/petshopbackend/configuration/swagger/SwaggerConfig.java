package com.project.petshopbackend.configuration.swagger;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springdoc.core.models.GroupedOpenApi;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    final String securitySchemeName = "bearerAuth";

    @Bean
    public OpenAPI apiInfo() {
        return new OpenAPI()
                .info(new Info()
                        .title("PetShop API")
                        .description("PetShop Spring Boot REST API - Swagger UI")
                        .version("v1.0.0")
                        .contact(new Contact()
                                .name("PetShop Team")
                                .email("petshop@example.com")
                                .url("https://petshop.example.com"))
                        .license(new License()
                                .name("Apache 2.0")
                                .url("https://www.apache.org/licenses/LICENSE-2.0.html"))
                )
                .addSecurityItem(new SecurityRequirement().addList(securitySchemeName))
                .components(new Components()
                        .addSecuritySchemes(securitySchemeName,
                                new SecurityScheme()
                                        .name(securitySchemeName)
                                        .type(SecurityScheme.Type.HTTP)
                                        .scheme("bearer")
                                        .bearerFormat("JWT")));
    }

    // ─── Auth ────────────────────────────────────────────────────────────────
    @Bean
    public GroupedOpenApi authApi() {
        return GroupedOpenApi.builder()
                .group("1. Auth")
                .pathsToMatch("/auth/**")
                .build();
    }

    // ─── Sản phẩm (public + admin) ───────────────────────────────────────────
    @Bean
    public GroupedOpenApi productApi() {
        return GroupedOpenApi.builder()
                .group("2. Products")
                .pathsToMatch("/api/products/**", "/api/admin/products/**")
                .build();
    }

    // ─── Danh mục ────────────────────────────────────────────────────────────
    @Bean
    public GroupedOpenApi categoryApi() {
        return GroupedOpenApi.builder()
                .group("3. Categories")
                .pathsToMatch("/api/categories/**", "/api/admin/categories/**")
                .build();
    }

    // ─── Đơn hàng ────────────────────────────────────────────────────────────
    @Bean
    public GroupedOpenApi orderApi() {
        return GroupedOpenApi.builder()
                .group("4. Orders")
                .pathsToMatch("/api/orders/**", "/api/admin/orders/**")
                .build();
    }

    // ─── Người dùng (Admin quản lý) ──────────────────────────────────────────
    @Bean
    public GroupedOpenApi userApi() {
        return GroupedOpenApi.builder()
                .group("5. Users (Admin)")
                .pathsToMatch("/api/admin/users/**")
                .build();
    }

    // ─── Liên hệ ─────────────────────────────────────────────────────────────
    @Bean
    public GroupedOpenApi contactApi() {
        return GroupedOpenApi.builder()
                .group("6. Contact")
                .pathsToMatch("/api/contact/**")
                .build();
    }

    // ─── Chat ────────────────────────────────────────────────────────────────
    @Bean
    public GroupedOpenApi chatApi() {
        return GroupedOpenApi.builder()
                .group("7. Chat")
                .pathsToMatch("/api/chat/**")
                .build();
    }

    // ─── Thông báo ───────────────────────────────────────────────────────────
    @Bean
    public GroupedOpenApi notificationApi() {
        return GroupedOpenApi.builder()
                .group("8. Notifications")
                .pathsToMatch("/api/notifications/**")
                .build();
    }

    // ─── Upload tệp tin ──────────────────────────────────────────────────────
    @Bean
    public GroupedOpenApi uploadApi() {
        return GroupedOpenApi.builder()
                .group("9. File Upload")
                .pathsToMatch("/api/upload/**")
                .build();
    }

    // ─── Dashboard (Admin) ───────────────────────────────────────────────────
    @Bean
    public GroupedOpenApi dashboardApi() {
        return GroupedOpenApi.builder()
                .group("10. Dashboard (Admin)")
                .pathsToMatch("/api/admin/dashboard/**")
                .build();
    }

    // ─── Tất cả (mặc định - đứng đầu alphabet) ───────────────────────────────
    @Bean
    public GroupedOpenApi allApi() {
        return GroupedOpenApi.builder()
                .group("0. All APIs")
                .pathsToMatch("/**")
                .build();
    }
}

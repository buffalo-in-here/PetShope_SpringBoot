package com.project.petshopbackend.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CategoryRequest {
    private Integer id; // null = create, có giá trị = update
    private String name;
    private String description;
    private String seo;
}

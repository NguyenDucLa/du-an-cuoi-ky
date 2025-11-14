
package com.example.backend.dto;

import lombok.Data;
import java.util.List; // Thêm import

@Data
public class CategoryDTO {
    private Long id;
    private String name;
    private Long parentId;
    
    // Thêm một danh sách để chứa các danh mục con
    private List<CategoryDTO> children; 
}
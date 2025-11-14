package com.example.backend.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder // Thêm annotation này để sử dụng builder pattern
public class ProductDTO {
    private Long id;
    private String name;
    private double price;
    private Integer quantity;
    private String description;
    private String image;
    private boolean isFeatured;
    private long viewCount;
    private LocalDateTime createdAt;
    
    // Thêm 2 trường này để hiển thị thông tin danh mục đầy đủ hơn
    private Long categoryId;
    private String categoryName;
}
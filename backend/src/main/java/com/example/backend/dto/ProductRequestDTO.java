package com.example.backend.dto;

import lombok.Data;

@Data
public class ProductRequestDTO {
    private String name;
    private double price;
    private Integer quantity;
    private String description;
    private String image;
    private boolean isFeatured;
    private Long categoryId; // Chỉ cần gửi ID của danh mục là đủ
}
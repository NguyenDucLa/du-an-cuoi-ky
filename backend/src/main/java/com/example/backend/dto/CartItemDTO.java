package com.example.backend.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CartItemDTO {
    private Long cartItemId;
    private Long productId;
    private String productName;
    private String productImageUrl;
    private double price;
    private int quantity;
}
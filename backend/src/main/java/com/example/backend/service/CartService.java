package com.example.backend.service;

import com.example.backend.dto.AddToCartRequest;
import com.example.backend.dto.CartDTO;
import com.example.backend.dto.UpdateCartItemRequest;

public interface CartService {
    CartDTO getCartForCurrentUser();
    CartDTO addProductToCart(AddToCartRequest request);
    CartDTO updateProductQuantityInCart(Long cartItemId, UpdateCartItemRequest request);
    void removeProductFromCart(Long cartItemId);
}
package com.example.backend.controller;

import com.example.backend.dto.AddToCartRequest;
import com.example.backend.dto.CartDTO;
import com.example.backend.dto.UpdateCartItemRequest;
import com.example.backend.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public ResponseEntity<CartDTO> getMyCart() {
        return ResponseEntity.ok(cartService.getCartForCurrentUser());
    }

    @PostMapping("/items")
    public ResponseEntity<CartDTO> addItemToCart(@RequestBody AddToCartRequest request) {
        return ResponseEntity.ok(cartService.addProductToCart(request));
    }

    @PutMapping("/items/{cartItemId}")
    public ResponseEntity<CartDTO> updateItemInCart(@PathVariable Long cartItemId,
                                                    @RequestBody UpdateCartItemRequest request) {
        return ResponseEntity.ok(cartService.updateProductQuantityInCart(cartItemId, request));
    }

    @DeleteMapping("/items/{cartItemId}")
    public ResponseEntity<Void> removeItemFromCart(@PathVariable Long cartItemId) {
        cartService.removeProductFromCart(cartItemId);
        return ResponseEntity.noContent().build();
    }
}
package com.example.backend.service.impl;

import com.example.backend.dto.*;
import com.example.backend.entity.*;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.repository.*;
import com.example.backend.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service // Annotation quan trọng để khắc phục lỗi "Bean could not be found"
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {

    private final UserRepository userRepository;
    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final CartItemRepository cartItemRepository;

    @Override
    @Transactional(readOnly = true)
    public CartDTO getCartForCurrentUser() {
        UserEntity currentUser = getCurrentUser();
        CartEntity cart = getOrCreateCart(currentUser);
        return toCartDTO(cart);
    }

    @Override
    @Transactional
    public CartDTO addProductToCart(AddToCartRequest request) {
        UserEntity currentUser = getCurrentUser();
        CartEntity cart = getOrCreateCart(currentUser);
        ProductEntity product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + request.getProductId()));

        Optional<CartItemEntity> existingItem = cart.getItems().stream()
                .filter(item -> item.getProduct().getId().equals(product.getId()))
                .findFirst();

        if (existingItem.isPresent()) {
            CartItemEntity item = existingItem.get();
            item.setQuantity(item.getQuantity() + request.getQuantity());
        } else {
            CartItemEntity newItem = new CartItemEntity();
            newItem.setCart(cart);
            newItem.setProduct(product);
            newItem.setQuantity(request.getQuantity());
            cart.getItems().add(newItem);
        }

        CartEntity savedCart = cartRepository.save(cart);
        return toCartDTO(savedCart);
    }

    @Override
    @Transactional
    public CartDTO updateProductQuantityInCart(Long cartItemId, UpdateCartItemRequest request) {
        UserEntity currentUser = getCurrentUser();
        CartEntity cart = getOrCreateCart(currentUser);

        CartItemEntity itemToUpdate = cart.getItems().stream()
                .filter(item -> item.getId().equals(cartItemId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found in your cart with id: " + cartItemId));

        if (request.getQuantity() <= 0) {
            cart.getItems().remove(itemToUpdate);
            cartItemRepository.delete(itemToUpdate);
        } else {
            itemToUpdate.setQuantity(request.getQuantity());
        }

        CartEntity savedCart = cartRepository.save(cart);
        return toCartDTO(savedCart);
    }

    @Override
    @Transactional
    public void removeProductFromCart(Long cartItemId) {
        UserEntity currentUser = getCurrentUser();
        CartEntity cart = getOrCreateCart(currentUser);

        CartItemEntity itemToRemove = cart.getItems().stream()
                .filter(item -> item.getId().equals(cartItemId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found in your cart with id: " + cartItemId));
        
        cart.getItems().remove(itemToRemove);
        cartRepository.save(cart);
    }

    private UserEntity getCurrentUser() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String username;
        if (principal instanceof UserDetails) {
            username = ((UserDetails) principal).getUsername();
        } else {
            username = principal.toString();
        }
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with username: " + username));
    }

    private CartEntity getOrCreateCart(UserEntity user) {
        return cartRepository.findByUser_Id(user.getId())
                .orElseGet(() -> {
                    CartEntity newCart = new CartEntity();
                    newCart.setUser(user);
                    return cartRepository.save(newCart);
                });
    }
    
    // --- PHẦN QUAN TRỌNG ĐÃ ĐƯỢC CẬP NHẬT ---
    private CartDTO toCartDTO(CartEntity cart) {
        List<CartItemDTO> itemDTOs = cart.getItems().stream().map(item -> CartItemDTO.builder()
                .cartItemId(item.getId())
                .productId(item.getProduct().getId())
                .productName(item.getProduct().getName())
                .productImageUrl(item.getProduct().getImage()) // <-- ĐÃ SỬA: từ getImageUrl() thành getImage()
                .price(item.getProduct().getPrice())
                .quantity(item.getQuantity())
                .build()).collect(Collectors.toList());

        double totalPrice = itemDTOs.stream()
                .mapToDouble(item -> item.getPrice() * item.getQuantity())
                .sum();
        
        int totalItems = itemDTOs.stream()
                .mapToInt(CartItemDTO::getQuantity)
                .sum();

        return CartDTO.builder()
                .id(cart.getId())
                .items(itemDTOs)
                .totalItems(totalItems)
                .totalPrice(totalPrice)
                .build();
    }
}
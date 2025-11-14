package com.example.backend.service;

import com.example.backend.dto.ProductDTO;
import com.example.backend.dto.ProductRequestDTO;
import java.util.List;

public interface ProductService {

    // --- Chức năng CRUD ---
    List<ProductDTO> getAllProducts();
    ProductDTO getProductById(Long id);
    ProductDTO createProduct(ProductRequestDTO productRequestDTO);
    ProductDTO updateProduct(Long id, ProductRequestDTO productRequestDTO);
    void deleteProduct(Long id);

    // --- THÊM CÁC API CŨ ---
    List<ProductDTO> getFeaturedProducts();
    List<ProductDTO> getNewestProducts();
    List<ProductDTO> getMostViewedProducts();
    List<ProductDTO> searchProducts(String query);
    List<ProductDTO> getRelatedProducts(Long categoryId);
}
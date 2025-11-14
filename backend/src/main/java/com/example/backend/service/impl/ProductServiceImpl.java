package com.example.backend.service.impl;

import com.example.backend.dto.ProductDTO;
import com.example.backend.dto.ProductRequestDTO;
import com.example.backend.entity.CategoryEntity;
import com.example.backend.entity.ProductEntity;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.repository.CategoryRepository;
import com.example.backend.repository.ProductRepository;
import com.example.backend.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    // --- CÁC PHƯƠNG THỨC CRUD CƠ BẢN (GIỮ NGUYÊN) ---

    @Override
    public List<ProductDTO> getAllProducts() {
        return productRepository.findAll().stream().map(this::toProductDTO).collect(Collectors.toList());
    }

    @Override
    @Transactional // Thêm Transactional để đảm bảo việc lưu view count thành công
    public ProductDTO getProductById(Long id) {
        ProductEntity product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        
        // Logic tăng view count được đặt ở đây
        product.setViewCount(product.getViewCount() + 1);
        // Không cần gọi save() tường minh vì @Transactional sẽ tự động lưu khi kết thúc phương thức
        
        return toProductDTO(product);
    }

    @Override
    @Transactional
    public ProductDTO createProduct(ProductRequestDTO request) {
        CategoryEntity category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + request.getCategoryId()));

        ProductEntity product = new ProductEntity();
        product.setName(request.getName());
        product.setPrice(request.getPrice());
        product.setQuantity(request.getQuantity());
        product.setDescription(request.getDescription());
        product.setImage(request.getImage());
        product.setFeatured(request.isFeatured());
        product.setCategory(category);
        // Các trường như viewCount, createdAt sẽ tự động được gán giá trị mặc định
        
        ProductEntity savedProduct = productRepository.save(product);
        return toProductDTO(savedProduct);
    }

    @Override
    @Transactional
    public ProductDTO updateProduct(Long id, ProductRequestDTO request) {
        ProductEntity product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        
        CategoryEntity category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + request.getCategoryId()));

        product.setName(request.getName());
        product.setPrice(request.getPrice());
        product.setQuantity(request.getQuantity());
        product.setDescription(request.getDescription());
        product.setImage(request.getImage());
        product.setFeatured(request.isFeatured());
        product.setCategory(category);

        ProductEntity updatedProduct = productRepository.save(product);
        return toProductDTO(updatedProduct);
    }

    @Override
    public void deleteProduct(Long id) {
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Product not found with id: " + id);
        }
        productRepository.deleteById(id);
    }

    // --- BỔ SUNG LOGIC CHO CÁC API PHỨC TẠP HƠN ---

    @Override
    public List<ProductDTO> getFeaturedProducts() {
        return productRepository.findTop5ByIsFeaturedTrue().stream()
                .map(this::toProductDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductDTO> getNewestProducts() {
        return productRepository.findTop5ByOrderByCreatedAtDesc().stream()
                .map(this::toProductDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductDTO> getMostViewedProducts() {
        return productRepository.findTop5ByOrderByViewCountDesc().stream()
                .map(this::toProductDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductDTO> searchProducts(String query) {
        return productRepository.findByNameContainingIgnoreCase(query).stream()
                .map(this::toProductDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductDTO> getRelatedProducts(Long categoryId) {
        CategoryEntity requestedCategory = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + categoryId));

        Set<Long> categoryIdsToSearch = new HashSet<>();
        categoryIdsToSearch.add(requestedCategory.getId());

        if (requestedCategory.getChildren() != null && !requestedCategory.getChildren().isEmpty()) {
            requestedCategory.getChildren().forEach(child -> categoryIdsToSearch.add(child.getId()));
        }

        return productRepository.findByCategoryIdIn(categoryIdsToSearch).stream()
                .map(this::toProductDTO)
                .collect(Collectors.toList());
    }

    // --- PHƯƠNG THỨC HELPER ĐỂ CHUYỂN ĐỔI ENTITY -> DTO ---
    private ProductDTO toProductDTO(ProductEntity product) {
        if (product == null) {
            return null;
        }
        return ProductDTO.builder()
                .id(product.getId())
                .name(product.getName())
                .price(product.getPrice())
                .quantity(product.getQuantity())
                .description(product.getDescription())
                .image(product.getImage())
                .isFeatured(product.isFeatured())
                .viewCount(product.getViewCount())
                .createdAt(product.getCreatedAt())
                .categoryName(product.getCategory() != null ? product.getCategory().getName() : null)
                .categoryId(product.getCategory() != null ? product.getCategory().getId() : null)
                .build();
    }
}
// src/main/java/com/example/backend/entity/ProductEntity.java

package com.example.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp; // Thêm import này
import java.time.LocalDateTime; // Thêm import này

@Entity
@Table(name = "products")
@Data
public class ProductEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private double price;
    private Integer quantity; 
    
    @Column(columnDefinition = "TEXT") 
    private String description;        

    private String image;  

    @ManyToOne
    @JoinColumn(name = "category_id")
    private CategoryEntity category;

    // --- CÁC TRƯỜNG MỚI ĐƯỢC THÊM VÀO ---

    // Mặc định sản phẩm không phải là nổi bật
    @Column(name = "is_featured", nullable = false)
    private boolean isFeatured = false;

    // Mặc định lượt xem là 0
    @Column(name = "view_count", nullable = false)
    private long viewCount = 0L;

    // Tự động thêm ngày giờ khi sản phẩm được tạo
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
}
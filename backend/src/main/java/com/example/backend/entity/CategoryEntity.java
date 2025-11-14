// src/main/java/com/example/backend/entity/CategoryEntity.java

package com.example.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "categories")
@Data
public class CategoryEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_id") // Sẽ tạo ra cột 'parent_id' trong database
    @ToString.Exclude      // Loại trừ các trường này khỏi hàm toString() để
    @EqualsAndHashCode.Exclude // tránh gây ra vòng lặp vô hạn khi truy vấn
    private CategoryEntity parent;

    // Mối quan hệ: Một danh mục cha có thể có NHIỀU danh mục con.
    @OneToMany(mappedBy = "parent", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Set<CategoryEntity> children = new HashSet<>();
    
  
}
// src/main/java/com/example/backend/repository/CategoryRepository.java

package com.example.backend.repository;

import com.example.backend.entity.CategoryEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CategoryRepository extends JpaRepository<CategoryEntity, Long> {

    List<CategoryEntity> findByParentIsNull();
}
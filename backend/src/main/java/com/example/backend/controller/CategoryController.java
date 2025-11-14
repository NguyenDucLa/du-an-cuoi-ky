package com.example.backend.controller;

import com.example.backend.dto.CategoryDTO;
import com.example.backend.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    // Chỉ cần inject CategoryService
    private final CategoryService categoryService;

    /**
     * API trả về toàn bộ danh mục dưới dạng cây (cha chứa con).
     * Dùng cho menu đa cấp ở Navbar.
     */
    @GetMapping("/tree")
    public ResponseEntity<List<CategoryDTO>> getCategoryTree() {
        return ResponseEntity.ok(categoryService.getCategoryTree());
    }

    /**
     * API trả về toàn bộ danh mục dưới dạng danh sách phẳng.
     * Dùng cho dropdown trong các form admin.
     */
    @GetMapping
    public ResponseEntity<List<CategoryDTO>> getAllCategoriesFlat() {
        return ResponseEntity.ok(categoryService.getAllCategoriesFlat());
    }
    
    /**
     * API để tạo một danh mục mới (dành cho admin).
     */
    @PostMapping
    public ResponseEntity<CategoryDTO> createCategory(@RequestBody CategoryDTO categoryDTO) {
        CategoryDTO createdCategory = categoryService.createCategory(categoryDTO);
        return new ResponseEntity<>(createdCategory, HttpStatus.CREATED);
    }
}
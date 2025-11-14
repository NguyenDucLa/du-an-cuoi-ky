package com.example.backend.service;

import com.example.backend.dto.CategoryDTO;
import java.util.List;

public interface CategoryService {

    /**
     * Lấy danh sách danh mục dưới dạng cây đệ quy.
     * Dùng cho menu ở trang chủ.
     */
    List<CategoryDTO> getCategoryTree();

    /**
     * Lấy danh sách tất cả danh mục dưới dạng phẳng (không đệ quy).
     * Dùng cho dropdown trong form admin.
     */
    List<CategoryDTO> getAllCategoriesFlat();
    
    /**
     * Tạo một danh mục mới.
     */
    CategoryDTO createCategory(CategoryDTO categoryDTO);
}
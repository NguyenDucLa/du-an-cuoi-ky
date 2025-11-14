package com.example.backend.service.impl;

import com.example.backend.dto.CategoryDTO;
import com.example.backend.entity.CategoryEntity;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.repository.CategoryRepository;
import com.example.backend.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    @Override
    public List<CategoryDTO> getCategoryTree() {
        // 1. Lấy tất cả các danh mục cha (parent is null)
        List<CategoryEntity> parentCategories = categoryRepository.findByParentIsNull();
        // 2. Chuyển đổi mỗi danh mục cha (và các con của nó) thành DTO
        return parentCategories.stream()
                .map(this::convertToDtoWithChildren)
                .collect(Collectors.toList());
    }

    @Override
    public List<CategoryDTO> getAllCategoriesFlat() {
        // Lấy tất cả danh mục và chuyển đổi sang DTO cơ bản (không có children)
        return categoryRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public CategoryDTO createCategory(CategoryDTO categoryDTO) {
        CategoryEntity category = new CategoryEntity();
        category.setName(categoryDTO.getName());

        // Nếu có parentId, tìm và gán đối tượng cha
        if (categoryDTO.getParentId() != null) {
            CategoryEntity parent = categoryRepository.findById(categoryDTO.getParentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Parent category not found with id: " + categoryDTO.getParentId()));
            category.setParent(parent);
        }

        CategoryEntity savedCategory = categoryRepository.save(category);
        return convertToDto(savedCategory);
    }


    // --- CÁC HÀM HELPER CHUYỂN ĐỔI (ĐƯỢC CHUYỂN TỪ CONTROLLER SANG) ---

    /**
     * Hàm convert DTO đệ quy: Chuyển đổi một entity và TẤT CẢ các con của nó.
     */
    private CategoryDTO convertToDtoWithChildren(CategoryEntity category) {
        CategoryDTO dto = convertToDto(category);
        if (category.getChildren() != null && !category.getChildren().isEmpty()) {
            dto.setChildren(
                category.getChildren().stream()
                        .map(this::convertToDtoWithChildren) // Đệ quy ở đây
                        .collect(Collectors.toList())
            );
        }
        return dto;
    }

    /**
     * Hàm convert DTO cơ bản (không có con)
     */
    private CategoryDTO convertToDto(CategoryEntity categoryEntity) {
        CategoryDTO dto = new CategoryDTO();
        dto.setId(categoryEntity.getId());
        dto.setName(categoryEntity.getName());
        if (categoryEntity.getParent() != null) {
            dto.setParentId(categoryEntity.getParent().getId());
        }
        return dto;
    }
}
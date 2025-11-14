// src/main/java/com/example/backend/repository/ProductRepository.java

package com.example.backend.repository;

import com.example.backend.entity.ProductEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Collection; 

public interface ProductRepository extends JpaRepository<ProductEntity, Long> {
    
    List<ProductEntity> findByCategoryId(Long categoryId);

    //  lấy sản phẩm của cả cha và con.
    List<ProductEntity> findByCategoryIdIn(Collection<Long> categoryIds);


    // --- CẬP NHẬT CÁC HÀM TRUY VẤN ĐỂ GIỚI HẠN LÀ 5 ---

    /**
     * Tìm 5 sản phẩm nổi bật hàng đầu
     * THAY ĐỔI Ở ĐÂY: Thêm "Top5" vào tên phương thức
     */
    List<ProductEntity> findTop5ByIsFeaturedTrue();

    /**
     * Tìm 5 sản phẩm có lượt xem cao nhất, sắp xếp giảm dần
     * THAY ĐỔI Ở ĐÂY: Đổi "Top10" thành "Top5"
     */
    List<ProductEntity> findTop5ByOrderByViewCountDesc();

    /**
     * Tìm 5 sản phẩm được tạo gần đây nhất, sắp xếp theo ngày tạo giảm dần
     * THAY ĐỔI Ở ĐÂY: Đổi "Top10" thành "Top5"
     */
    List<ProductEntity> findTop5ByOrderByCreatedAtDesc();

    
    
    /**
     * --- PHƯƠNG THỨC MỚI ĐỂ TÌM KIẾM SẢN PHẨM ---
     * Tìm tất cả sản phẩm có 'name' chứa chuỗi 'keyword', không phân biệt hoa/thường.
     * Ví dụ: keyword="phone" sẽ tìm thấy "Iphone 15" và "SmartPhone XYZ".
     */
    List<ProductEntity> findByNameContainingIgnoreCase(String keyword);
}
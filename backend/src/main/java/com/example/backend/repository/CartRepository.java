package com.example.backend.repository;

import com.example.backend.entity.CartEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CartRepository extends JpaRepository<CartEntity, Long> {
    Optional<CartEntity> findByUser_Id(Long userId);
}
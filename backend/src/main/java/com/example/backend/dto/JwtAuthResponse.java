// src/main/java/com/example/backend/dto/AuthResponse.java (Để trả về token)
package com.example.backend.dto;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
@Data 
@Builder 
@AllArgsConstructor 
@NoArgsConstructor public class JwtAuthResponse { 
    private String token;
}
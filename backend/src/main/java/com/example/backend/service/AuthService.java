// src/main/java/com/example/backend/service/AuthService.java
package com.example.backend.service;

import com.example.backend.dto.JwtAuthResponse;
import com.example.backend.dto.LoginRequest;
import com.example.backend.dto.RegisterRequest;

public interface AuthService {
    JwtAuthResponse register(RegisterRequest request);
    JwtAuthResponse login(LoginRequest request);
}
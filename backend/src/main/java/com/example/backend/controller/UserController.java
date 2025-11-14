package com.example.backend.controller;

import com.example.backend.dto.UpdateProfileRequest;
import com.example.backend.dto.UserProfileDTO;
import com.example.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Collections;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<UserProfileDTO> getMyProfile() {
        return ResponseEntity.ok(userService.getUserProfile());
    }

    @PutMapping("/profile")
    public ResponseEntity<UserProfileDTO> updateMyProfile(@RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(userService.updateUserProfile(request));
    }

    // --- THÊM ENDPOINT NÀY ---
    @GetMapping("/check-admin")
    public ResponseEntity<?> checkAdminRole() {
        boolean isAdmin = userService.isAdmin();
        // Trả về một object JSON thay vì chỉ boolean
        return ResponseEntity.ok(Collections.singletonMap("isAdmin", isAdmin));
    }
}
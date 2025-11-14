package com.example.backend.service.impl;

import com.example.backend.dto.UpdateProfileRequest;
import com.example.backend.dto.UserProfileDTO;
import com.example.backend.entity.UserEntity;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.repository.UserRepository;
import com.example.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    public UserProfileDTO getUserProfile() {
        UserEntity currentUser = getCurrentUser();
        return toUserProfileDTO(currentUser);
    }

    @Override
    @Transactional
    public UserProfileDTO updateUserProfile(UpdateProfileRequest request) {
        UserEntity currentUser = getCurrentUser();

        currentUser.setFullName(request.getFullName());
        currentUser.setAddress(request.getAddress());
        currentUser.setPhone(request.getPhone());
        currentUser.setEmail(request.getEmail());

        
        UserEntity updatedUser = userRepository.save(currentUser);
        return toUserProfileDTO(updatedUser);
    }

    
    // --- THÊM LOGIC KIỂM TRA ADMIN ---
    @Override
    public boolean isAdmin() {
        UserEntity currentUser = getCurrentUser();
        // Giả sử vai trò được lưu là "ADMIN"
        return "ADMIN".equalsIgnoreCase(currentUser.getRole());
    }

    private UserEntity getCurrentUser() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String username;
        if (principal instanceof UserDetails) {
            username = ((UserDetails) principal).getUsername();
        } else {
            username = principal.toString();
        }
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with username: " + username));
    }

    private UserProfileDTO toUserProfileDTO(UserEntity user) {
        return UserProfileDTO.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .address(user.getAddress())
                .phone(user.getPhone())
                .build();
    }
}
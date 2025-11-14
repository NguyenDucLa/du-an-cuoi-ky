package com.example.backend.service;

import com.example.backend.dto.UpdateProfileRequest;
import com.example.backend.dto.UserProfileDTO;

public interface UserService {
    UserProfileDTO getUserProfile();
    UserProfileDTO updateUserProfile(UpdateProfileRequest request);

    boolean isAdmin(); 
}
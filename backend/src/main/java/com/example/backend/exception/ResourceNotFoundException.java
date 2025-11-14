package com.example.backend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * Exception này được ném ra khi một tài nguyên cụ thể (ví dụ: Product, User, CartItem)
 * không được tìm thấy trong cơ sở dữ liệu.
 * Annotation @ResponseStatus(value = HttpStatus.NOT_FOUND) sẽ tự động
 * trả về mã lỗi HTTP 404 Not Found cho client khi exception này được ném ra từ controller.
 */
@ResponseStatus(value = HttpStatus.NOT_FOUND)
public class ResourceNotFoundException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
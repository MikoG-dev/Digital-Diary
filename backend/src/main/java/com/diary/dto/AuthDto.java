package com.diary.dto;

import lombok.Data;

public class AuthDto {
    @Data
    public static class LoginRequest {
        private String email;
        private String password;
    }

    @Data
    public static class RegisterRequest {
        private String fullName;
        private String email;
        private String password;
    }

    @Data
    public static class AuthResponse {
        private String token;
        private String userId;
        private String email;
        private String fullName;

        public AuthResponse(String token, String userId, String email, String fullName) {
            this.token = token;
            this.userId = userId;
            this.email = email;
            this.fullName = fullName;
        }
    }
}

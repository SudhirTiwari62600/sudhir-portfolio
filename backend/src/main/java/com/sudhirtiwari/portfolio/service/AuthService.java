package com.sudhirtiwari.portfolio.service;

import com.sudhirtiwari.portfolio.config.JwtUtil;
import com.sudhirtiwari.portfolio.dto.LoginRequest;
import com.sudhirtiwari.portfolio.dto.LoginResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public LoginResponse login(LoginRequest request) {
        // Throws BadCredentialsException on failure -> handled by GlobalExceptionHandler
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        String token = jwtUtil.generateToken(request.getEmail());
        return new LoginResponse(token);
    }
}

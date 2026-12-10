package com.example.garden_tracker_backend.security;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Logowanie: /api/auth. */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final JwtService jwtService;

    /**
     * Loguje użytkownika i wydaje token JWT. POST /api/auth/login
     *
     * Dane logowania są przekazywane w nagłówku Authorization: Basic base64(email:hasło)
     * i sprawdzane przez Spring Security przed wywołaniem tej metody.
     * Złe dane logowania: 401.
     *
     * @return token JWT do nagłówka Authorization: Bearer w kolejnych żądaniach
     */
    @PostMapping("/login")
    public AuthResponse login() {
        return new AuthResponse(jwtService.createToken());
    }
}

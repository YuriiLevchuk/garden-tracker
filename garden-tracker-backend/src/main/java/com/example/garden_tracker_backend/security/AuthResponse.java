package com.example.garden_tracker_backend.security;

/**
 * Odpowiedź na logowanie.
 *
 * @param token token JWT
 */
public record AuthResponse(String token) {
}

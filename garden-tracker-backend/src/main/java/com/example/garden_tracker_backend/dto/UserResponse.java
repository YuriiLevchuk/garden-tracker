package com.example.garden_tracker_backend.dto;

/**
 * Użytkownik zwracany przez API (bez hasła).
 *
 * @param id    id użytkownika
 * @param email adres e-mail
 */
public record UserResponse(
        Long id,
        String email
) {
}

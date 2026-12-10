package com.example.garden_tracker_backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Dane rejestracji użytkownika.
 *
 * @param email    adres e-mail; wymagany, poprawny format, unikalny
 * @param password hasło; min. 8 znaków (zapisywane jako hash BCrypt)
 */
public record UserRequest(
        @NotNull
        @Email
        String email,
        @NotBlank
        @Size(min = 8)
        String password
) {
}

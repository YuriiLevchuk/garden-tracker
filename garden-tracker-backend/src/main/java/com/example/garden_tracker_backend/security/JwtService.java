package com.example.garden_tracker_backend.security;

import io.jsonwebtoken.JwtException;

/** Tworzenie i weryfikacja tokenów JWT. */
public interface JwtService {

    /**
     * Tworzy token dla zalogowanego użytkownika.
     *
     * @return podpisany token JWT
     */
    String createToken();
    /**
     * Weryfikuje token i odczytuje z niego id użytkownika.
     *
     * @param token token JWT
     * @return id użytkownika (pole sub)
     * @throws JwtException gdy token jest nieprawidłowy, sfałszowany lub wygasł
     * @throws IllegalArgumentException gdy token jest pusty
     */
    Long getSubject(String token) throws JwtException, IllegalArgumentException;
}

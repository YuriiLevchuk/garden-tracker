package com.example.garden_tracker_backend.exception;

/**
 * Treść odpowiedzi z błędem.
 *
 * @param message opis błędu
 */
public record ExceptionResponse(
        String message
) {
}

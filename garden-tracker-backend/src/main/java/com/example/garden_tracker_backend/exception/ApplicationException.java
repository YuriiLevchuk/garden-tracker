package com.example.garden_tracker_backend.exception;

/**
 * Bazowa klasa błędów biznesowych aplikacji.
 *
 * Każdy wyjątek dziedziczący po tej klasie jest zamieniany przez
 * {@link com.example.garden_tracker_backend.controller.ApplicationExceptionHandler}
 * na odpowiedź HTTP 400 z komunikatem.
 */
public abstract class ApplicationException extends RuntimeException {

    /** @param message komunikat zwracany klientowi w polu message */
    public ApplicationException(String message) {
        super(message);
    }
}

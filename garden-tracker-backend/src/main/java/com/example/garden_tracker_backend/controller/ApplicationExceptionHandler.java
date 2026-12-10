package com.example.garden_tracker_backend.controller;

import com.example.garden_tracker_backend.exception.ApplicationException;
import com.example.garden_tracker_backend.exception.ExceptionResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.HandlerMethodValidationException;

import java.util.ArrayList;
import java.util.List;

/**
 * Globalna obsługa błędów REST API.
 *
 * Zamienia wyjątki aplikacji i błędy walidacji na odpowiedź HTTP 400
 * z treścią {@link com.example.garden_tracker_backend.exception.ExceptionResponse} (pole message).
 */
@RestControllerAdvice
@Slf4j
public class ApplicationExceptionHandler {

    /**
     * Obsługuje błędy biznesowe, np. istniejący e-mail albo nieistniejący ogród.
     *
     * @param e zgłoszony wyjątek aplikacji
     * @return odpowiedź 400 z komunikatem wyjątku
     */
    @ExceptionHandler(value = ApplicationException.class)
    public ResponseEntity<ExceptionResponse> handleApplicationException(ApplicationException e) {
        log.error("Application exception thrown: {}", e.getMessage());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new ExceptionResponse(e.getMessage()));
    }

    /**
     * Obsługuje błędy walidacji parametrów ścieżki i zapytania (np. ujemne id).
     *
     * @param e wyjątek walidacji parametrów metody
     * @return odpowiedź 400 z listą błędów w formacie "parametr: komunikat"
     */
    @ExceptionHandler(value = HandlerMethodValidationException.class)
    public ResponseEntity<ExceptionResponse> handleHandlerMethodValidationException(HandlerMethodValidationException e) {
        log.error("Handler method validation exception thrown: {}", e.getMessage());
        List<String> messages = new ArrayList<>();
        for(var p : e.getParameterValidationResults()) {
            for(var err : p.getResolvableErrors()) {
                messages.add(p.getMethodParameter().getParameterName() + ": " + err.getDefaultMessage());
            }
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new ExceptionResponse(String.join(", ", messages)));
    }

    /**
     * Obsługuje błędy walidacji treści żądania (adnotacje w obiektach *Request).
     *
     * @param e wyjątek walidacji treści żądania
     * @return odpowiedź 400 z listą błędów w formacie "pole: komunikat"
     */
    @ExceptionHandler(value = MethodArgumentNotValidException.class)
    public ResponseEntity<ExceptionResponse> handleMethodArgumentNotValidException(MethodArgumentNotValidException e) {
        log.error("Invalid method argument exception thrown: {}", e.getMessage());
        String[] messages = e.getFieldErrors().stream()
                .map(fieldError -> fieldError.getField() + ": " + fieldError.getDefaultMessage())
                .toArray(String[]::new);
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new ExceptionResponse(String.join(", ", messages)));
    }
}

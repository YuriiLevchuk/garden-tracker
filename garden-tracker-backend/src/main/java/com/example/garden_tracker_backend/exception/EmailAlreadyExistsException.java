package com.example.garden_tracker_backend.exception;

/** Rejestracja z adresem e-mail, który jest już zajęty. */
public class EmailAlreadyExistsException extends ApplicationException {

    public EmailAlreadyExistsException(String email) {
        super("Email already exists: " + email);
    }
}

package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.model.User;

/** Dostęp do zalogowanego użytkownika. */
public interface UserProvider {

    /**
     * @return zalogowany użytkownik
     * @throws IllegalStateException gdy żądanie nie jest uwierzytelnione
     */
    User getCurrentUser();
}

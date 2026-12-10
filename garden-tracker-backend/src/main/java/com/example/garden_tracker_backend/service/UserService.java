package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.dto.UserRequest;
import com.example.garden_tracker_backend.dto.UserResponse;

/** Logika użytkowników. */
public interface UserService {

    /**
     * Rejestruje użytkownika. Hasło jest zapisywane jako hash BCrypt.
     *
     * @param userRequest e-mail i hasło
     * @return id utworzonego użytkownika
     * @throws EmailAlreadyExistsException gdy e-mail jest już zajęty
     */
    Long createUser(UserRequest userRequest);
    /** @return dane zalogowanego użytkownika */
    UserResponse getCurrentUser();
}

package com.example.garden_tracker_backend.controller;

import com.example.garden_tracker_backend.dto.UserRequest;
import com.example.garden_tracker_backend.dto.UserResponse;
import com.example.garden_tracker_backend.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/** REST API użytkowników: /api/users. */
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    /**
     * Rejestruje nowego użytkownika. POST /api/users
     *
     * Jedyny endpoint (poza logowaniem) dostępny bez tokenu JWT.
     *
     * @param userRequest e-mail i hasło (min. 8 znaków)
     * @return 201 Created z id użytkownika; 400, gdy e-mail jest już zajęty
     */
    @PostMapping
    public ResponseEntity<Long> createUser(@Valid @RequestBody UserRequest userRequest) {
        return ResponseEntity.status(HttpStatus.CREATED).body(userService.createUser(userRequest));
    }

    /**
     * Zwraca dane zalogowanego użytkownika. GET /api/users
     *
     * @return id i e-mail użytkownika z tokenu JWT
     */
    @GetMapping
    public UserResponse getCurrentUser() {
        return userService.getCurrentUser();
    }
}

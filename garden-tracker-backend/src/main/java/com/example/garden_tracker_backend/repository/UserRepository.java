package com.example.garden_tracker_backend.repository;

import com.example.garden_tracker_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

/** Dostęp do tabeli users. */
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Wyszukuje użytkownika po adresie e-mail.
     *
     * Porównanie uwzględnia wielkość liter.
     *
     * @param email adres e-mail
     * @return użytkownik albo pusty Optional
     */
    Optional<User> findByEmail(String email);
}

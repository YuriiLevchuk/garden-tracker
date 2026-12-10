package com.example.garden_tracker_backend.repository;

import com.example.garden_tracker_backend.model.Garden;
import com.example.garden_tracker_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/** Dostęp do tabeli gardens. */
public interface GardenRepository extends JpaRepository<Garden, Long> {

    /**
     * @param user właściciel
     * @return ogrody użytkownika
     */
    List<Garden> findGardensByUser(User user);
    /**
     * @param name nazwa ogrodu
     * @param user właściciel
     * @return true, gdy użytkownik ma już ogród o tej nazwie
     */
    boolean existsByNameAndUser(String name, User user);
    /**
     * @param id   id ogrodu
     * @param user użytkownik
     * @return true, gdy ogród istnieje i należy do użytkownika
     */
    boolean existsByIdAndUser(Long id, User user);
}

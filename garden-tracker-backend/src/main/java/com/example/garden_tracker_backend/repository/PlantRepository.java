package com.example.garden_tracker_backend.repository;

import com.example.garden_tracker_backend.model.Plant;
import com.example.garden_tracker_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/** Dostęp do tabeli plants. */
public interface PlantRepository extends JpaRepository<Plant, Long> {

    /**
     * @param gardenId id ogrodu
     * @return rośliny w ogrodzie
     */
    List<Plant> findAllByGardenId(Long gardenId);
    /**
     * @param id   id rośliny
     * @param user użytkownik
     * @return true, gdy roślina istnieje i rośnie w ogrodzie użytkownika
     */
    boolean existsByIdAndGardenUser(Long id, User user);
}

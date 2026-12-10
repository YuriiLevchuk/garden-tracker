package com.example.garden_tracker_backend.repository;

import com.example.garden_tracker_backend.model.GardeningTask;
import com.example.garden_tracker_backend.model.User;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

/** Dostęp do tabeli gardening_tasks. */
public interface GardeningTaskRepository extends JpaRepository<GardeningTask, UUID> {

    /**
     * Zwraca prace w ogrodzie razem z roślinami (jedno zapytanie dzięki EntityGraph).
     *
     * @param gardenId id ogrodu
     * @return prace w ogrodzie
     */
    @EntityGraph(attributePaths = {"plants"})
    List<GardeningTask> findAllByGardenId(Long gardenId);
    /**
     * @param id   UUID pracy
     * @param user użytkownik
     * @return true, gdy praca istnieje i została zapisana przez użytkownika
     */
    boolean existsByIdAndUser(UUID id, User user);
}

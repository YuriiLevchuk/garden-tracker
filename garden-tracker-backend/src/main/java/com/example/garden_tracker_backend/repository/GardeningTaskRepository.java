package com.example.garden_tracker_backend.repository;

import com.example.garden_tracker_backend.model.GardeningTask;
import com.example.garden_tracker_backend.model.User;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface GardeningTaskRepository extends JpaRepository<GardeningTask, UUID> {

    @EntityGraph(attributePaths = {"plants"})
    List<GardeningTask> findAllByGardenId(Long gardenId);
    boolean existsByIdAndUser(UUID id, User user);
}

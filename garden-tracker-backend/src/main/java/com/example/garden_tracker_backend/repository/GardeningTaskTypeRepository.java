package com.example.garden_tracker_backend.repository;

import com.example.garden_tracker_backend.model.GardeningTaskType;
import org.springframework.data.jpa.repository.JpaRepository;

/** Dostęp do słownika typów prac (tabela gardening_task_types). */
public interface GardeningTaskTypeRepository extends JpaRepository<GardeningTaskType, Long> {

}

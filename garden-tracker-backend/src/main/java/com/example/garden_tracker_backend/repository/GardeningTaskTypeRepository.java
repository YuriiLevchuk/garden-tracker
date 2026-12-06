package com.example.garden_tracker_backend.repository;

import com.example.garden_tracker_backend.model.GardeningTaskType;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GardeningTaskTypeRepository extends JpaRepository<GardeningTaskType, Long> {

}

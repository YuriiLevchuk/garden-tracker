package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.dto.GardeningTaskTypeResponse;
import com.example.garden_tracker_backend.model.GardeningTaskType;

import java.util.List;

public interface GardeningTaskTypeService {

    List<GardeningTaskTypeResponse> getAllGardeningTaskTypes();
    GardeningTaskType getGardeningTaskTypeEntity(Long id);
}

package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.dto.PlantRequest;
import com.example.garden_tracker_backend.dto.PlantResponse;
import com.example.garden_tracker_backend.model.Plant;

import java.util.List;
import java.util.Set;

public interface PlantService {

    Long createPlant(PlantRequest plantRequest);
    List<PlantResponse> getAllPlants(Long gardenId);
    void deletePlant(Long id);
    boolean isOwnedByCurrentUser(Long plantId);
    List<Plant> getPlantEntities(Set<Long> ids);
}

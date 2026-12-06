package com.example.garden_tracker_backend.dto;

import java.util.List;
import java.util.UUID;

public record GardeningTaskResponse(
        UUID id,
        String realizationTime,
        String gardeningTaskType,
        String category,
        List<PlantResponse> plants
) {
}

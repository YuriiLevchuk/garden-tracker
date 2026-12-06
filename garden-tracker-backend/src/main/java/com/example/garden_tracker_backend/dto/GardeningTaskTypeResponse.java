package com.example.garden_tracker_backend.dto;

public record GardeningTaskTypeResponse(
        Long id,
        String name,
        Boolean interactsWithPlants,
        String category
) {
}

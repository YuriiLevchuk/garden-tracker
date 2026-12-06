package com.example.garden_tracker_backend.dto;

public record PlantResponse(
        Long id,
        Integer quantity,
        String description,
        String plantType
) {
}

package com.example.garden_tracker_backend.dto;

/**
 * Gatunek rośliny zwracany przez API.
 *
 * @param id   id gatunku
 * @param name nazwa gatunku
 */
public record PlantTypeResponse(
        Long id,
        String name
) {
}

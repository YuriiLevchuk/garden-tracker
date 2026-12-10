package com.example.garden_tracker_backend.dto;

/**
 * Roślina zwracana przez API.
 *
 * @param id          id rośliny
 * @param quantity    liczba roślin
 * @param description opis (może być null)
 * @param plantType   nazwa gatunku
 */
public record PlantResponse(
        Long id,
        Integer quantity,
        String description,
        String plantType
) {
}

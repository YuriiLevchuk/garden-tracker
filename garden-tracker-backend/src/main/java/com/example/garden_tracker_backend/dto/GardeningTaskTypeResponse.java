package com.example.garden_tracker_backend.dto;

/**
 * Typ pracy ogrodowej zwracany przez API.
 *
 * @param id                  id typu
 * @param name                nazwa typu, np. "Water garden beds"
 * @param interactsWithPlants czy praca dotyczy konkretnych roślin
 * @param category            nazwa kategorii, np. "Summer Maintenance"
 */
public record GardeningTaskTypeResponse(
        Long id,
        String name,
        Boolean interactsWithPlants,
        String category
) {
}

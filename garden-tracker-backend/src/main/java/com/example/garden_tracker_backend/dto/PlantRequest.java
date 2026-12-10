package com.example.garden_tracker_backend.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

/**
 * Dane do dodania rośliny.
 *
 * @param quantity    liczba roślin; wymagana, min. 1
 * @param description opcjonalny opis
 * @param gardenId    id ogrodu
 * @param plantTypeId id gatunku ze słownika /api/plant-types
 */
public record PlantRequest(
        @NotNull
        @Min(value = 1)
        Integer quantity,
        String description,
        @NotNull
        @PositiveOrZero
        Long gardenId,
        @NotNull
        @PositiveOrZero
        Long plantTypeId
) {
}

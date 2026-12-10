package com.example.garden_tracker_backend.dto;

import java.util.List;
import java.util.UUID;

/**
 * Praca ogrodowa zwracana przez API.
 *
 * @param id                UUID pracy
 * @param realizationTime   czas wykonania (ISO-8601 UTC)
 * @param gardeningTaskType nazwa typu pracy
 * @param category          nazwa kategorii typu pracy
 * @param plants            rośliny, których dotyczy praca
 */
public record GardeningTaskResponse(
        UUID id,
        String realizationTime,
        String gardeningTaskType,
        String category,
        List<PlantResponse> plants
) {
}

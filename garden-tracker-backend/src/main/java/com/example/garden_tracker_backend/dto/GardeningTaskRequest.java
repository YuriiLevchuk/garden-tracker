package com.example.garden_tracker_backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.PositiveOrZero;

import java.util.Set;

/**
 * Dane do zapisania wykonanej pracy ogrodowej.
 *
 * @param realizationTime     czas wykonania w formacie ISO-8601 UTC, np. 2026-12-10T09:00:00Z
 * @param gardenId            id ogrodu
 * @param gardeningTaskTypeId id typu pracy
 * @param plantIds            id roślin, których dotyczy praca; puste dla typów, które nie dotyczą roślin,
 *                            niepuste dla typów, które ich dotyczą
 */
public record GardeningTaskRequest(
        @NotNull
        @NotBlank
        @Pattern(
                regexp = "^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])T([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(\\.\\d{1,9})?Z$",
                message = "Realization time must be ISO-8601 UTC (e.g. 2024-05-20T14:30:00Z)"
        )
        String realizationTime,
        @NotNull
        @PositiveOrZero
        Long gardenId,
        @NotNull
        @PositiveOrZero
        Long gardeningTaskTypeId,
        @NotNull
        Set<Long> plantIds
) {
}

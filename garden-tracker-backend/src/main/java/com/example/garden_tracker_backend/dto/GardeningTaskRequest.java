package com.example.garden_tracker_backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.PositiveOrZero;

import java.util.Set;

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

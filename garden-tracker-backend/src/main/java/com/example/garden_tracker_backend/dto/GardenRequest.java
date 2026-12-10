package com.example.garden_tracker_backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Dane do utworzenia ogrodu.
 *
 * @param name nazwa ogrodu; niepusta, maks. 20 znaków, unikalna wśród ogrodów użytkownika
 */
public record GardenRequest(
        @NotBlank
        @Size(max = 20)
        String name
) {
}

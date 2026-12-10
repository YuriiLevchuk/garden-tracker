package com.example.garden_tracker_backend.dto;

/**
 * Ogród zwracany przez API.
 *
 * @param id   id ogrodu
 * @param name nazwa ogrodu
 */
public record GardenResponse(
        Long id,
        String name
) {
}

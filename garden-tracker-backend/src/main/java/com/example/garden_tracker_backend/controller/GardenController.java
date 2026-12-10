package com.example.garden_tracker_backend.controller;

import com.example.garden_tracker_backend.dto.GardenRequest;
import com.example.garden_tracker_backend.dto.GardenResponse;
import com.example.garden_tracker_backend.service.GardenService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST API ogrodów: /api/gardens.
 *
 * Wszystkie operacje wymagają tokenu JWT. Użytkownik ma dostęp wyłącznie do własnych ogrodów.
 */
@RestController
@RequestMapping("/api/gardens")
@RequiredArgsConstructor
public class GardenController {

    private final GardenService gardenService;

    /**
     * Tworzy ogród zalogowanego użytkownika. POST /api/gardens
     *
     * @param gardenRequest nazwa ogrodu (niepusta, maks. 20 znaków)
     * @return 201 Created z id utworzonego ogrodu; 400, gdy użytkownik ma już ogród o tej nazwie
     */
    @PostMapping
    public ResponseEntity<Long> createGarden(@Valid @RequestBody GardenRequest gardenRequest) {
        return ResponseEntity.status(HttpStatus.CREATED).body(gardenService.createGarden(gardenRequest));
    }

    /**
     * Zwraca ogrody zalogowanego użytkownika. GET /api/gardens
     *
     * @return lista ogrodów (id, nazwa)
     */
    @GetMapping
    public List<GardenResponse> getAllGardens() {
        return gardenService.getAllGardens();
    }

    /**
     * Zwraca jeden ogród. GET /api/gardens/{id}
     *
     * Dostępne tylko dla właściciela ogrodu (w innym przypadku 403).
     *
     * @param gardenId id ogrodu
     * @return dane ogrodu
     */
    @PreAuthorize("@gardenServiceImpl.isOwnedByCurrentUser(#gardenId)")
    @GetMapping("/{id}")
    public GardenResponse getGarden(@PathVariable(name = "id") @PositiveOrZero Long gardenId) {
        return gardenService.getGarden(gardenId);
    }

    /**
     * Usuwa ogród wraz z jego roślinami i pracami. DELETE /api/gardens/{id}
     *
     * @param gardenId id ogrodu
     * @return 204 No Content; 403, gdy ogród nie istnieje lub należy do innego użytkownika
     */
    @PreAuthorize("@gardenServiceImpl.isOwnedByCurrentUser(#gardenId)")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGarden(@PathVariable(name = "id") @PositiveOrZero Long gardenId) {
        gardenService.deleteGarden(gardenId);
        return ResponseEntity.noContent().build();
    }
}

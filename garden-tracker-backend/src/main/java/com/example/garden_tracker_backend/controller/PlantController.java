package com.example.garden_tracker_backend.controller;

import com.example.garden_tracker_backend.dto.PlantRequest;
import com.example.garden_tracker_backend.dto.PlantResponse;
import com.example.garden_tracker_backend.service.PlantService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST API roślin: /api/plants.
 *
 * Rośliny należą do ogrodów. Wszystkie operacje wymagają tokenu JWT
 * i dotyczą wyłącznie ogrodów zalogowanego użytkownika.
 */
@RestController
@RequestMapping("/api/plants")
@RequiredArgsConstructor
public class PlantController {

    private final PlantService plantService;

    /**
     * Dodaje roślinę do ogrodu. POST /api/plants
     *
     * Dostępne tylko dla właściciela ogrodu wskazanego w gardenId.
     *
     * @param plantRequest ogród, gatunek, ilość (min. 1) i opcjonalny opis
     * @return 201 Created z id utworzonej rośliny
     */
    @PreAuthorize("@gardenServiceImpl.isOwnedByCurrentUser(#plantRequest.gardenId())")
    @PostMapping
    public ResponseEntity<Long> createPlant(@Valid @RequestBody PlantRequest plantRequest) {
        return ResponseEntity.status(HttpStatus.CREATED).body(plantService.createPlant(plantRequest));
    }

    /**
     * Zwraca rośliny w ogrodzie. GET /api/plants?garden_id={id}
     *
     * @param gardenId id ogrodu (musi należeć do zalogowanego użytkownika)
     * @return lista roślin
     */
    @PreAuthorize("@gardenServiceImpl.isOwnedByCurrentUser(#gardenId)")
    @GetMapping
    public List<PlantResponse> getAllPlants(@RequestParam(name = "garden_id") @PositiveOrZero Long gardenId) {
        return plantService.getAllPlants(gardenId);
    }

    /**
     * Usuwa roślinę. DELETE /api/plants/{id}
     *
     * Powiązania rośliny z pracami w dzienniku są usuwane kaskadowo.
     *
     * @param plantId id rośliny (musi należeć do ogrodu zalogowanego użytkownika)
     * @return 204 No Content
     */
    @PreAuthorize("@plantServiceImpl.isOwnedByCurrentUser(#plantId)")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlant(@PathVariable(name = "id") @PositiveOrZero Long plantId) {
        plantService.deletePlant(plantId);
        return ResponseEntity.noContent().build();
    }
}

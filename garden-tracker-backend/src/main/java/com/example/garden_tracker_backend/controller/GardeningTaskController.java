package com.example.garden_tracker_backend.controller;

import com.example.garden_tracker_backend.dto.GardeningTaskRequest;
import com.example.garden_tracker_backend.dto.GardeningTaskResponse;
import com.example.garden_tracker_backend.service.GardeningTaskService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

/**
 * REST API dziennika prac ogrodowych: /api/gardening-tasks.
 *
 * Praca to czynność wykonana w ogrodzie w określonym czasie, np. podlewanie lub przycinanie.
 * Wszystkie operacje wymagają tokenu JWT i dotyczą wyłącznie ogrodów zalogowanego użytkownika.
 */
@RestController
@RequestMapping("/api/gardening-tasks")
@RequiredArgsConstructor
public class GardeningTaskController {

    private final GardeningTaskService gardeningTaskService;

    /**
     * Zapisuje wykonaną pracę w ogrodzie. POST /api/gardening-tasks
     *
     * Dostępne tylko dla właściciela ogrodu wskazanego w gardenId.
     *
     * @param gardeningTaskRequest czas wykonania, ogród, typ pracy i rośliny, których dotyczy
     * @return 201 Created z UUID zapisanej pracy
     */
    @PreAuthorize("@gardenServiceImpl.isOwnedByCurrentUser(#gardeningTaskRequest.gardenId())")
    @PostMapping
    public ResponseEntity<UUID> createGardeningTask(@Valid @RequestBody GardeningTaskRequest gardeningTaskRequest) {
        return ResponseEntity.status(HttpStatus.CREATED).body(gardeningTaskService.createGardeningTask(gardeningTaskRequest));
    }

    /**
     * Zwraca historię prac w ogrodzie. GET /api/gardening-tasks?garden_id={id}
     *
     * @param gardenId id ogrodu (musi należeć do zalogowanego użytkownika)
     * @return lista prac z typem, kategorią i roślinami
     */
    @PreAuthorize("@gardenServiceImpl.isOwnedByCurrentUser(#gardenId)")
    @GetMapping
    public List<GardeningTaskResponse> getAllGardeningTasks(@RequestParam(name = "garden_id") @PositiveOrZero Long gardenId) {
        return gardeningTaskService.getAllGardeningTasks(gardenId);
    }

    /**
     * Usuwa pracę z dziennika. DELETE /api/gardening-tasks/{id}
     *
     * @param gardeningTaskId UUID pracy (musi należeć do zalogowanego użytkownika)
     * @return 204 No Content
     */
    @PreAuthorize("@gardeningTaskServiceImpl.isOwnedByCurrentUser(#gardeningTaskId)")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGardeningTask(@PathVariable(name = "id") UUID gardeningTaskId) {
        gardeningTaskService.deleteGardeningTask(gardeningTaskId);
        return ResponseEntity.noContent().build();
    }
}

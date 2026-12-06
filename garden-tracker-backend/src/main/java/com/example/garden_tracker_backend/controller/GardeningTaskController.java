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

@RestController
@RequestMapping("/api/gardening-tasks")
@RequiredArgsConstructor
public class GardeningTaskController {

    private final GardeningTaskService gardeningTaskService;

    @PreAuthorize("@gardenServiceImpl.isOwnedByCurrentUser(#gardeningTaskRequest.gardenId())")
    @PostMapping
    public ResponseEntity<UUID> createGardeningTask(@Valid @RequestBody GardeningTaskRequest gardeningTaskRequest) {
        return ResponseEntity.status(HttpStatus.CREATED).body(gardeningTaskService.createGardeningTask(gardeningTaskRequest));
    }

    @PreAuthorize("@gardenServiceImpl.isOwnedByCurrentUser(#gardenId)")
    @GetMapping
    public List<GardeningTaskResponse> getAllGardeningTasks(@RequestParam(name = "garden_id") @PositiveOrZero Long gardenId) {
        return gardeningTaskService.getAllGardeningTasks(gardenId);
    }

    @PreAuthorize("@gardeningTaskServiceImpl.isOwnedByCurrentUser(#gardeningTaskId)")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGardeningTask(@PathVariable(name = "id") UUID gardeningTaskId) {
        gardeningTaskService.deleteGardeningTask(gardeningTaskId);
        return ResponseEntity.noContent().build();
    }
}

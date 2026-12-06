package com.example.garden_tracker_backend.controller;

import com.example.garden_tracker_backend.dto.GardeningTaskTypeResponse;
import com.example.garden_tracker_backend.service.GardeningTaskTypeService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/gardening-task-types")
@RequiredArgsConstructor
public class GardeningTaskTypeController {

    private final GardeningTaskTypeService gardeningTaskTypeService;

    @GetMapping
    public List<GardeningTaskTypeResponse> getAllGardeningTaskTypes() {
        return gardeningTaskTypeService.getAllGardeningTaskTypes();
    }
}

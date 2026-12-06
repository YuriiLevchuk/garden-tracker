package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.dto.GardeningTaskRequest;
import com.example.garden_tracker_backend.dto.GardeningTaskResponse;

import java.util.List;
import java.util.UUID;

public interface GardeningTaskService {

    UUID createGardeningTask(GardeningTaskRequest gardeningTaskRequest);
    List<GardeningTaskResponse> getAllGardeningTasks(Long gardenId);
    void deleteGardeningTask(UUID id);
    boolean isOwnedByCurrentUser(UUID gardeningTaskId);
}

package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.dto.GardeningTaskRequest;
import com.example.garden_tracker_backend.dto.GardeningTaskResponse;
import com.example.garden_tracker_backend.dto.PlantResponse;
import com.example.garden_tracker_backend.exception.GardeningTaskDoesNotExistException;
import com.example.garden_tracker_backend.exception.GardeningTaskTypeDoesNotAcceptPlantsException;
import com.example.garden_tracker_backend.exception.GardeningTaskTypeRequiresPlantsException;
import com.example.garden_tracker_backend.model.GardeningTask;
import com.example.garden_tracker_backend.repository.GardeningTaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

/** Implementacja {@link GardeningTaskService}. */
@Service
@RequiredArgsConstructor
public class GardeningTaskServiceImpl implements GardeningTaskService {

    private final GardeningTaskRepository gardeningTaskRepository;
    private final GardenService gardenService;
    private final GardeningTaskTypeService gardeningTaskTypeService;
    private final PlantService plantService;
    private final UserProvider userProvider;

    @Override
    public UUID createGardeningTask(GardeningTaskRequest gardeningTaskRequest) {
        var gardeningTaskType = gardeningTaskTypeService.getGardeningTaskTypeEntity(gardeningTaskRequest.gardeningTaskTypeId());
        if(gardeningTaskType.getInteractsWithPlants() && gardeningTaskRequest.plantIds().isEmpty()) {
            throw new GardeningTaskTypeRequiresPlantsException(gardeningTaskType.getId());
        } else if(!gardeningTaskType.getInteractsWithPlants() && !gardeningTaskRequest.plantIds().isEmpty()) {
            throw new GardeningTaskTypeDoesNotAcceptPlantsException(gardeningTaskType.getId());
        }
        var gardeningTask = GardeningTask.builder()
                .realizationTime(Instant.parse(gardeningTaskRequest.realizationTime()))
                .user(userProvider.getCurrentUser())
                .garden(gardenService.getGardenEntity(gardeningTaskRequest.gardenId()))
                .gardeningTaskType(gardeningTaskType)
                .plants(plantService.getPlantEntities(gardeningTaskRequest.plantIds()))
                .build();
        return gardeningTaskRepository.save(gardeningTask).getId();
    }

    @Override
    public List<GardeningTaskResponse> getAllGardeningTasks(Long gardenId) {
        return gardeningTaskRepository.findAllByGardenId(gardenId).stream()
                .map(g -> new GardeningTaskResponse(
                        g.getId(),
                        g.getRealizationTime().toString(),
                        g.getGardeningTaskType().getName(),
                        g.getGardeningTaskType().getCategory().getName(),
                        g.getPlants().stream()
                                .map(p -> new PlantResponse(p.getId(), p.getQuantity(), p.getDescription(), p.getPlantType().getName()))
                                .toList()
                ))
                .toList();
    }

    @Override
    public void deleteGardeningTask(UUID id) {
        if(gardeningTaskRepository.findById(id).isEmpty()) {
            throw new GardeningTaskDoesNotExistException(id);
        }
        gardeningTaskRepository.deleteById(id);
    }

    @Override
    public boolean isOwnedByCurrentUser(UUID gardeningTaskId) {
        return gardeningTaskRepository.existsByIdAndUser(gardeningTaskId, userProvider.getCurrentUser());
    }
}

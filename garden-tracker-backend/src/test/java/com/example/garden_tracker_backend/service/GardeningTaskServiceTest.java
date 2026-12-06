package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.dto.GardeningTaskRequest;
import com.example.garden_tracker_backend.dto.GardeningTaskResponse;
import com.example.garden_tracker_backend.exception.GardeningTaskDoesNotExistException;
import com.example.garden_tracker_backend.exception.GardeningTaskTypeDoesNotAcceptPlantsException;
import com.example.garden_tracker_backend.exception.GardeningTaskTypeRequiresPlantsException;
import com.example.garden_tracker_backend.model.*;
import com.example.garden_tracker_backend.repository.GardeningTaskRepository;
import org.junit.jupiter.api.Test;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static com.example.garden_tracker_backend.TestConstants.*;

public class GardeningTaskServiceTest {

    private final GardeningTaskRepository gardeningTaskRepository = mock(GardeningTaskRepository.class);
    private final GardenService gardenService = mock(GardenService.class);
    private final GardeningTaskTypeService gardeningTaskTypeService = mock(GardeningTaskTypeService.class);
    private final PlantService plantService = mock(PlantService.class);
    private final UserProvider userProvider = mock(UserProvider.class);
    private final GardeningTaskService gardeningTaskService = new GardeningTaskServiceImpl(
            gardeningTaskRepository,
            gardenService,
            gardeningTaskTypeService,
            plantService,
            userProvider);

    @Test
    public void givenGardeningTaskTypeInteractsWithPlantsAndPlantsNotEmpty_whenCreateGardeningTask_thenReturnId() {
        var gardeningTaskType = GardeningTaskType.builder()
                .id(1L)
                .interactsWithPlants(true)
                .build();
        var gardeningTaskRequest = new GardeningTaskRequest(TEST_REALIZATION_TIME, 1L, gardeningTaskType.getId(), Set.of(1L));
        var gardeningTask = GardeningTask.builder()
                .id(UUID.randomUUID())
                .build();
        when(gardenService.getGardenEntity(gardeningTaskRequest.gardenId())).thenReturn(new Garden());
        when(gardeningTaskTypeService.getGardeningTaskTypeEntity(gardeningTaskRequest.gardeningTaskTypeId())).thenReturn(gardeningTaskType);
        when(plantService.getPlantEntities(gardeningTaskRequest.plantIds())).thenReturn(List.of());
        when(userProvider.getCurrentUser()).thenReturn(new User());
        when(gardeningTaskRepository.save(any())).thenReturn(gardeningTask);
        var result = gardeningTaskService.createGardeningTask(gardeningTaskRequest);
        assertEquals(gardeningTask.getId(), result);
        verify(gardeningTaskRepository, times(1)).save(any());
    }

    @Test
    public void givenGardeningTaskTypeDoesNotInteractsWithPlantsAndPlantsEmpty_whenCreateGardeningTask_thenReturnId() {
        var gardeningTaskType = GardeningTaskType.builder()
                .id(1L)
                .interactsWithPlants(false)
                .build();
        var gardeningTaskRequest = new GardeningTaskRequest(TEST_REALIZATION_TIME, 1L, gardeningTaskType.getId(), Set.of());
        var gardeningTask = GardeningTask.builder()
                .id(UUID.randomUUID())
                .build();
        when(gardenService.getGardenEntity(gardeningTaskRequest.gardenId())).thenReturn(new Garden());
        when(gardeningTaskTypeService.getGardeningTaskTypeEntity(gardeningTaskRequest.gardeningTaskTypeId())).thenReturn(gardeningTaskType);
        when(plantService.getPlantEntities(gardeningTaskRequest.plantIds())).thenReturn(List.of());
        when(userProvider.getCurrentUser()).thenReturn(new User());
        when(gardeningTaskRepository.save(any())).thenReturn(gardeningTask);
        var result = gardeningTaskService.createGardeningTask(gardeningTaskRequest);
        assertEquals(gardeningTask.getId(), result);
        verify(gardeningTaskRepository, times(1)).save(any());
    }

    @Test
    public void givenGardeningTaskTypeDoesNotInteractWithPlantsAndPlantsNotEmpty_whenCreateGardeningTask_thenThrow() {
        var gardeningTaskType = GardeningTaskType.builder()
                .id(1L)
                .interactsWithPlants(false)
                .build();
        var gardeningTaskRequest = new GardeningTaskRequest(TEST_REALIZATION_TIME, 1L, gardeningTaskType.getId(), Set.of(1L));
        when(gardeningTaskTypeService.getGardeningTaskTypeEntity(gardeningTaskRequest.gardeningTaskTypeId())).thenReturn(gardeningTaskType);
        assertThrows(GardeningTaskTypeDoesNotAcceptPlantsException.class, () -> {
            gardeningTaskService.createGardeningTask(gardeningTaskRequest);
        });
        verify(gardeningTaskRepository, times(0)).save(any());
    }

    @Test
    public void givenGardeningTaskTypeInteractsWithPlantsAndPlantsEmpty_whenCreateGardeningTask_thenThrow() {
        var gardeningTaskType = GardeningTaskType.builder()
                .id(1L)
                .interactsWithPlants(true)
                .build();
        var gardeningTaskRequest = new GardeningTaskRequest(TEST_REALIZATION_TIME, 1L, gardeningTaskType.getId(), Set.of());
        when(gardeningTaskTypeService.getGardeningTaskTypeEntity(gardeningTaskRequest.gardeningTaskTypeId())).thenReturn(gardeningTaskType);
        assertThrows(GardeningTaskTypeRequiresPlantsException.class, () -> {
            gardeningTaskService.createGardeningTask(gardeningTaskRequest);
        });
        verify(gardeningTaskRepository, times(0)).save(any());
    }

    @Test
    public void whenGetAllGardeningTasks_thenReturnGardeningTaskResponseList() {
        var category = Category.builder()
                .name(TEST_CATEGORY_NAME)
                .build();
        var gardeningTaskType = GardeningTaskType.builder()
                .name(TEST_GARDENING_TASK_TYPE_NAME)
                .category(category)
                .build();
        var plantType = PlantType.builder()
                .name(TEST_PLANT_TYPE_NAME)
                .build();
        var plant = Plant.builder()
                .quantity(1)
                .plantType(plantType)
                .build();
        var gardeningTask = GardeningTask.builder()
                .id(UUID.randomUUID())
                .realizationTime(Instant.parse(TEST_REALIZATION_TIME))
                .gardeningTaskType(gardeningTaskType)
                .plants(List.of(plant))
                .build();
        var gardenId = 1L;
        when(gardeningTaskRepository.findAllByGardenId(gardenId)).thenReturn(List.of(gardeningTask));
        List<GardeningTaskResponse> result = gardeningTaskService.getAllGardeningTasks(gardenId);
        assertEquals(1, result.size());
        assertEquals(gardeningTask.getId(), result.get(0).id());
        assertEquals(gardeningTask.getRealizationTime().toString(), result.get(0).realizationTime());
        assertEquals(gardeningTaskType.getName(), result.get(0).gardeningTaskType());
        assertEquals(category.getName(), result.get(0).category());
        assertEquals(1, result.get(0).plants().size());
    }

    @Test
    public void givenGardeningTaskExists_whenDeleteGardeningTask_thenRepositoryCalled() {
        var gardeningTask = GardeningTask.builder()
                .id(UUID.randomUUID())
                .build();
        when(gardeningTaskRepository.findById(gardeningTask.getId())).thenReturn(Optional.of(gardeningTask));
        gardeningTaskService.deleteGardeningTask(gardeningTask.getId());
        verify(gardeningTaskRepository, times(1)).deleteById(gardeningTask.getId());
    }

    @Test
    public void givenGardeningTaskNotExist_whenDeleteGardeningTask_thenThrow() {
        var gardeningTaskId = UUID.randomUUID();
        when(gardeningTaskRepository.findById(gardeningTaskId)).thenReturn(Optional.empty());
        assertThrows(GardeningTaskDoesNotExistException.class, () -> {
            gardeningTaskService.deleteGardeningTask(gardeningTaskId);
        });
        verify(gardeningTaskRepository, times(0)).deleteById(gardeningTaskId);
    }
}

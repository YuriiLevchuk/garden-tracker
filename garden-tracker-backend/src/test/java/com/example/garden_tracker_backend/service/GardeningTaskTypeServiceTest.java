package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.dto.GardeningTaskTypeResponse;
import com.example.garden_tracker_backend.exception.GardeningTaskTypeDoesNotExistException;
import com.example.garden_tracker_backend.model.Category;
import com.example.garden_tracker_backend.model.GardeningTaskType;
import com.example.garden_tracker_backend.repository.GardeningTaskTypeRepository;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static com.example.garden_tracker_backend.TestConstants.*;

public class GardeningTaskTypeServiceTest {

    private final GardeningTaskTypeRepository gardeningTaskTypeRepository = mock(GardeningTaskTypeRepository.class);
    private final GardeningTaskTypeService gardeningTaskTypeService = new GardeningTaskTypeServiceImpl(gardeningTaskTypeRepository);

    @Test
    public void whenGetAllGardeningTaskTypes_thenReturnGardeningTaskTypeResponseList() {
        var category = Category.builder()
                .name(TEST_CATEGORY_NAME)
                .build();
        var gardeningTaskType = GardeningTaskType.builder()
                .id(1L)
                .name(TEST_GARDENING_TASK_TYPE_NAME)
                .interactsWithPlants(false)
                .category(category)
                .build();
        when(gardeningTaskTypeRepository.findAll()).thenReturn(List.of(gardeningTaskType));
        List<GardeningTaskTypeResponse> result = gardeningTaskTypeService.getAllGardeningTaskTypes();
        assertEquals(1, result.size());
        assertEquals(gardeningTaskType.getId(), result.get(0).id());
        assertEquals(gardeningTaskType.getName(), result.get(0).name());
        assertEquals(gardeningTaskType.getInteractsWithPlants(), result.get(0).interactsWithPlants());
        assertEquals(gardeningTaskType.getCategory().getName(), result.get(0).category());
    }

    @Test
    public void givenGardeningTaskTypeExists_whenGetGardeningTaskTypeEntity_thenReturnGardeningTaskTypeEntity() {
        var gardeningTaskType = GardeningTaskType.builder()
                .id(1L)
                .name(TEST_GARDENING_TASK_TYPE_NAME)
                .interactsWithPlants(false)
                .build();
        when(gardeningTaskTypeRepository.findById(gardeningTaskType.getId())).thenReturn(Optional.of(gardeningTaskType));
        var result = gardeningTaskTypeService.getGardeningTaskTypeEntity(gardeningTaskType.getId());
        assertEquals(result, gardeningTaskType);
    }

    @Test
    public void givenGardeningTaskTypeNotExist_whenGetGardeningTaskTypeEntity_thenThrow() {
        var gardeningTaskTypeId = 1L;
        when(gardeningTaskTypeRepository.findById(gardeningTaskTypeId)).thenReturn(Optional.empty());
        assertThrows(GardeningTaskTypeDoesNotExistException.class, () -> {
            gardeningTaskTypeService.getGardeningTaskTypeEntity(gardeningTaskTypeId);
        });
    }
}

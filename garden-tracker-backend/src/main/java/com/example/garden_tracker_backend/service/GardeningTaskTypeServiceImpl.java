package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.dto.GardeningTaskTypeResponse;
import com.example.garden_tracker_backend.exception.GardeningTaskTypeDoesNotExistException;
import com.example.garden_tracker_backend.model.GardeningTaskType;
import com.example.garden_tracker_backend.repository.GardeningTaskTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/** Implementacja {@link GardeningTaskTypeService}. */
@Service
@RequiredArgsConstructor
public class GardeningTaskTypeServiceImpl implements GardeningTaskTypeService {

    private final GardeningTaskTypeRepository gardeningTaskTypeRepository;

    @Override
    public List<GardeningTaskTypeResponse> getAllGardeningTaskTypes() {
        return gardeningTaskTypeRepository.findAll().stream()
                .map(g -> new GardeningTaskTypeResponse(
                        g.getId(),
                        g.getName(),
                        g.getInteractsWithPlants(),
                        g.getCategory().getName()
                ))
                .toList();
    }

    @Override
    public GardeningTaskType getGardeningTaskTypeEntity(Long id) {
        return gardeningTaskTypeRepository.findById(id)
                .orElseThrow(() -> new GardeningTaskTypeDoesNotExistException(id));
    }
}

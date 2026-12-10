package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.dto.GardeningTaskTypeResponse;
import com.example.garden_tracker_backend.model.GardeningTaskType;

import java.util.List;

/** Logika słownika typów prac. */
public interface GardeningTaskTypeService {

    /** @return wszystkie typy prac z kategoriami */
    List<GardeningTaskTypeResponse> getAllGardeningTaskTypes();
    /**
     * @param id id typu pracy
     * @return encja typu pracy
     * @throws GardeningTaskTypeDoesNotExistException gdy typ nie istnieje
     */
    GardeningTaskType getGardeningTaskTypeEntity(Long id);
}

package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.dto.PlantTypeResponse;
import com.example.garden_tracker_backend.model.PlantType;

import java.util.List;

/** Logika słownika gatunków roślin. */
public interface PlantTypeService {

    /** @return wszystkie gatunki roślin */
    List<PlantTypeResponse> getAllPlantTypes();
    /**
     * @param id id gatunku
     * @return encja gatunku
     * @throws PlantTypeDoesNotExistException gdy gatunek nie istnieje
     */
    PlantType getPlantTypeEntity(Long id);
}

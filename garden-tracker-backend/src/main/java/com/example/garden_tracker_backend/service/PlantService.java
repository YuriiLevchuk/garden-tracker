package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.dto.PlantRequest;
import com.example.garden_tracker_backend.dto.PlantResponse;
import com.example.garden_tracker_backend.model.Plant;

import java.util.List;
import java.util.Set;

/** Logika roślin. */
public interface PlantService {

    /**
     * Dodaje roślinę do ogrodu.
     *
     * @param plantRequest ogród, gatunek, ilość i opis
     * @return id utworzonej rośliny
     * @throws GardenDoesNotExistException gdy ogród nie istnieje
     * @throws PlantTypeDoesNotExistException gdy gatunek nie istnieje
     */
    Long createPlant(PlantRequest plantRequest);
    /**
     * @param gardenId id ogrodu
     * @return rośliny w ogrodzie
     */
    List<PlantResponse> getAllPlants(Long gardenId);
    /**
     * @param id id rośliny
     * @throws PlantDoesNotExistException gdy roślina nie istnieje
     */
    void deletePlant(Long id);
    /**
     * Sprawdza, czy roślina rośnie w ogrodzie zalogowanego użytkownika. Używane w adnotacjach PreAuthorize.
     *
     * @param plantId id rośliny
     * @return true, gdy roślina istnieje i należy do zalogowanego użytkownika
     */
    boolean isOwnedByCurrentUser(Long plantId);
    /**
     * Pobiera encje roślin (do użytku w innych serwisach). Nieistniejące id są pomijane.
     *
     * @param ids id roślin
     * @return znalezione rośliny
     */
    List<Plant> getPlantEntities(Set<Long> ids);
}

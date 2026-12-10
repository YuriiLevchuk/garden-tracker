package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.dto.GardeningTaskRequest;
import com.example.garden_tracker_backend.dto.GardeningTaskResponse;

import java.util.List;
import java.util.UUID;

/** Logika dziennika prac ogrodowych. */
public interface GardeningTaskService {

    /**
     * Zapisuje pracę wykonaną przez zalogowanego użytkownika.
     *
     * @param gardeningTaskRequest czas, ogród, typ pracy i rośliny
     * @return UUID zapisanej pracy
     * @throws GardeningTaskTypeDoesNotExistException gdy typ pracy nie istnieje
     * @throws GardeningTaskTypeRequiresPlantsException gdy typ dotyczy roślin, a nie podano żadnej
     * @throws GardeningTaskTypeDoesNotAcceptPlantsException gdy typ nie dotyczy roślin, a je podano
     * @throws GardenDoesNotExistException gdy ogród nie istnieje
     */
    UUID createGardeningTask(GardeningTaskRequest gardeningTaskRequest);
    /**
     * @param gardenId id ogrodu
     * @return prace w ogrodzie
     */
    List<GardeningTaskResponse> getAllGardeningTasks(Long gardenId);
    /**
     * @param id UUID pracy
     * @throws GardeningTaskDoesNotExistException gdy praca nie istnieje
     */
    void deleteGardeningTask(UUID id);
    /**
     * Sprawdza, czy praca została zapisana przez zalogowanego użytkownika. Używane w adnotacjach PreAuthorize.
     *
     * @param gardeningTaskId UUID pracy
     * @return true, gdy praca istnieje i należy do zalogowanego użytkownika
     */
    boolean isOwnedByCurrentUser(UUID gardeningTaskId);
}

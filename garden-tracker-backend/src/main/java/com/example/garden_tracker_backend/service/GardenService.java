package com.example.garden_tracker_backend.service;

import com.example.garden_tracker_backend.dto.GardenRequest;
import com.example.garden_tracker_backend.dto.GardenResponse;
import com.example.garden_tracker_backend.model.Garden;

import java.util.List;

/** Logika ogrodów. */
public interface GardenService {

    /**
     * Tworzy ogród zalogowanego użytkownika.
     *
     * @param gardenRequest nazwa ogrodu
     * @return id utworzonego ogrodu
     * @throws GardenAlreadyExistsException gdy użytkownik ma już ogród o tej nazwie
     */
    Long createGarden(GardenRequest gardenRequest);
    /** @return ogrody zalogowanego użytkownika */
    List<GardenResponse> getAllGardens();
    /**
     * Usuwa ogród wraz z jego roślinami i pracami.
     *
     * @param id id ogrodu
     * @throws GardenDoesNotExistException gdy ogród nie istnieje
     */
    void deleteGarden(Long id);
    /**
     * Pobiera encję ogrodu (do użytku w innych serwisach).
     *
     * @param id id ogrodu
     * @return encja ogrodu
     * @throws GardenDoesNotExistException gdy ogród nie istnieje
     */
    Garden getGardenEntity(Long id);
    /**
     * Sprawdza, czy ogród należy do zalogowanego użytkownika. Używane w adnotacjach PreAuthorize.
     *
     * @param gardenId id ogrodu
     * @return true, gdy ogród istnieje i należy do zalogowanego użytkownika
     */
    boolean isOwnedByCurrentUser(Long gardenId);
    /**
     * @param id id ogrodu
     * @return dane ogrodu
     * @throws GardenDoesNotExistException gdy ogród nie istnieje
     */
    GardenResponse getGarden(Long id);
}

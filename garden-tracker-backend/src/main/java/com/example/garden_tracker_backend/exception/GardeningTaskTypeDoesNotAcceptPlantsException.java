package com.example.garden_tracker_backend.exception;

/** Podano rośliny dla typu pracy, który dotyczy całego ogrodu, a nie konkretnych roślin. */
public class GardeningTaskTypeDoesNotAcceptPlantsException extends ApplicationException {

    public GardeningTaskTypeDoesNotAcceptPlantsException(Long id) {
        super(String.format("Gardening task type with id %s does not accept plants", id));
    }
}

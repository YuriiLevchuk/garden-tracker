package com.example.garden_tracker_backend.exception;

/** Nie podano roślin dla typu pracy, który dotyczy konkretnych roślin. */
public class GardeningTaskTypeRequiresPlantsException extends ApplicationException {

    public GardeningTaskTypeRequiresPlantsException(Long id) {
        super(String.format("Gardening task type with id %s requires plants", id));
    }
}

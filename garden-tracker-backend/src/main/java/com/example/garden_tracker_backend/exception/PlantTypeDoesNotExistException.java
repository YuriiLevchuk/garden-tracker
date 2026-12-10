package com.example.garden_tracker_backend.exception;

/** Gatunek rośliny o podanym id nie istnieje. */
public class PlantTypeDoesNotExistException extends ApplicationException {

    public PlantTypeDoesNotExistException(Long id) {
        super(String.format("Plant type with id %s does not exist", id));
    }
}

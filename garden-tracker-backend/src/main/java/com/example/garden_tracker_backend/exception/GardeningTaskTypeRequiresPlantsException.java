package com.example.garden_tracker_backend.exception;

public class GardeningTaskTypeRequiresPlantsException extends ApplicationException {

    public GardeningTaskTypeRequiresPlantsException(Long id) {
        super(String.format("Gardening task type with id %s requires plants", id));
    }
}

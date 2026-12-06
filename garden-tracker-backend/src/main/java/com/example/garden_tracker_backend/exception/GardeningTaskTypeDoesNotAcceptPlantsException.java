package com.example.garden_tracker_backend.exception;

public class GardeningTaskTypeDoesNotAcceptPlantsException extends ApplicationException {

    public GardeningTaskTypeDoesNotAcceptPlantsException(Long id) {
        super(String.format("Gardening task type with id %s does not accept plants", id));
    }
}

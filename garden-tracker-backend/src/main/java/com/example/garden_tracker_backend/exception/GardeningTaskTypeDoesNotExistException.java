package com.example.garden_tracker_backend.exception;

public class GardeningTaskTypeDoesNotExistException extends ApplicationException {

    public GardeningTaskTypeDoesNotExistException(Long id) {
        super(String.format("Gardening task type with id %s does not exist", id));
    }
}

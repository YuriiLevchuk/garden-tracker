package com.example.garden_tracker_backend.exception;

import java.util.UUID;

public class GardeningTaskDoesNotExistException extends ApplicationException {

    public GardeningTaskDoesNotExistException(UUID id) {
        super(String.format("Gardening task with id %s does not exist", id));
    }
}

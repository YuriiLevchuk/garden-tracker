package com.example.garden_tracker_backend.validation;

import com.example.garden_tracker_backend.dto.GardeningTaskRequest;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;
import static com.example.garden_tracker_backend.TestConstants.*;

public class GardeningTaskRequestValidationTest {

    private Validator validator;

    @BeforeEach
    void setUp() {
        ValidatorFactory factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    @Test
    public void givenValidGardeningTaskRequest_whenValidate_thenNoViolation() {
        var gardeningTaskRequest = new GardeningTaskRequest(TEST_REALIZATION_TIME, 1L, 1L, Set.of());
        var violations = validator.validate(gardeningTaskRequest);

        assertTrue(violations.isEmpty());
    }

    @Test
    public void givenNullRealizationTime_whenValidate_thenViolate() {
        var gardeningTaskRequest = new GardeningTaskRequest(null, 1L, 1L, Set.of());
        var violations = validator.validate(gardeningTaskRequest);

        assertFalse(violations.isEmpty());
    }

    @Test
    public void givenBlankRealizationTime_whenValidate_thenViolate() {
        var gardeningTaskRequest = new GardeningTaskRequest(" ", 1L, 1L, Set.of());
        var violations = validator.validate(gardeningTaskRequest);

        assertFalse(violations.isEmpty());
    }

    @Test
    public void givenNullGardenId_whenValidate_thenViolate() {
        var gardeningTaskRequest = new GardeningTaskRequest(TEST_REALIZATION_TIME, null, 1L, Set.of());
        var violations = validator.validate(gardeningTaskRequest);

        assertFalse(violations.isEmpty());
    }

    @Test
    public void givenNegativeGardenId_whenValidate_thenViolate() {
        var gardeningTaskRequest = new GardeningTaskRequest(TEST_REALIZATION_TIME, -1L, 1L, Set.of());
        var violations = validator.validate(gardeningTaskRequest);

        assertFalse(violations.isEmpty());
    }

    @Test
    public void givenNullGardeningTaskTypeId_whenValidate_thenViolate() {
        var gardeningTaskRequest = new GardeningTaskRequest(TEST_REALIZATION_TIME, 1L, null, Set.of());
        var violations = validator.validate(gardeningTaskRequest);

        assertFalse(violations.isEmpty());
    }

    @Test
    public void givenNegativeGardeningTaskTypeId_whenValidate_thenViolate() {
        var gardeningTaskRequest = new GardeningTaskRequest(TEST_REALIZATION_TIME, 1L, -1L, Set.of());
        var violations = validator.validate(gardeningTaskRequest);

        assertFalse(violations.isEmpty());
    }

    @Test
    public void givenNullPlantIds_whenValidate_thenViolate() {
        var gardeningTaskRequest = new GardeningTaskRequest(TEST_REALIZATION_TIME, 1L, 1L, null);
        var violations = validator.validate(gardeningTaskRequest);

        assertFalse(violations.isEmpty());
    }
}

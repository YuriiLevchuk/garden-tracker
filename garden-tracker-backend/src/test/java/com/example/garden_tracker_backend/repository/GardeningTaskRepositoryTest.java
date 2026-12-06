package com.example.garden_tracker_backend.repository;

import com.example.garden_tracker_backend.IntegrationTest;
import com.example.garden_tracker_backend.model.Garden;
import com.example.garden_tracker_backend.model.GardeningTask;
import com.example.garden_tracker_backend.model.User;
import jakarta.transaction.Transactional;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

import static com.example.garden_tracker_backend.TestConstants.*;
import static com.example.garden_tracker_backend.TestConstants.TEST_PASSWORD;
import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@Transactional
public class GardeningTaskRepositoryTest extends IntegrationTest {

    private final GardenRepository gardenRepository;
    private final GardeningTaskRepository gardeningTaskRepository;
    private final UserRepository userRepository;

    @Autowired
    public GardeningTaskRepositoryTest(GardenRepository gardenRepository, GardeningTaskRepository gardeningTaskRepository, UserRepository userRepository) {
        this.gardenRepository = gardenRepository;
        this.gardeningTaskRepository = gardeningTaskRepository;
        this.userRepository = userRepository;
    }

    @Test
    public void givenGardenHasGardeningTasks_whenFindAllByGardenId_thenListNotEmpty() {
        var garden = Garden.builder()
                .name(TEST_GARDEN_NAME)
                .build();
        var gardeningTask = GardeningTask.builder()
                .realizationTime(Instant.now())
                .garden(garden)
                .build();
        gardenRepository.save(garden);
        gardeningTaskRepository.save(gardeningTask);
        var result = gardeningTaskRepository.findAllByGardenId(garden.getId());
        assertEquals(1, result.size());
    }

    @Test
    public void givenGardenHasNoGardeningTasks_whenFindAllByGardenId_thenListEmpty() {
        var garden = Garden.builder()
                .name(TEST_GARDEN_NAME)
                .build();
        gardenRepository.save(garden);
        var result = gardeningTaskRepository.findAllByGardenId(garden.getId());
        assertTrue(result.isEmpty());
    }

    @Test
    public void givenGardeningTaskExists_whenExistsByIdAndUser_thenReturnTrue() {
        var user = User.builder()
                .email(TEST_EMAIL)
                .password(TEST_PASSWORD)
                .build();
        userRepository.save(user);
        var gardeningTask = GardeningTask.builder()
                .realizationTime(Instant.now())
                .user(user)
                .build();
        var gardeningTaskId = gardeningTaskRepository.save(gardeningTask).getId();
        var result = gardeningTaskRepository.existsByIdAndUser(gardeningTaskId, user);
        assertTrue(result);
    }

    @Test
    public void givenGardeningTaskNotExist_whenExistsByIdAndUser_thenReturnFalse() {
        var user = User.builder()
                .email(TEST_EMAIL)
                .password(TEST_PASSWORD)
                .build();
        userRepository.save(user);
        var result = gardeningTaskRepository.existsByIdAndUser(UUID.randomUUID(), user);
        assertFalse(result);
    }

    @Test
    public void givenGardeningTaskExistsWithDifferentUser_whenExistsByIdAndUser_thenReturnFalse() {
        var user1 = User.builder()
                .email(TEST_EMAIL)
                .password(TEST_PASSWORD)
                .build();
        var user2 = User.builder()
                .email("user2@email.com")
                .password(TEST_PASSWORD)
                .build();
        userRepository.saveAll(List.of(user1, user2));
        var gardeningTask = GardeningTask.builder()
                .realizationTime(Instant.now())
                .user(user1)
                .build();
        var gardeningTaskId = gardeningTaskRepository.save(gardeningTask).getId();
        var result = gardeningTaskRepository.existsByIdAndUser(gardeningTaskId, user2);
        assertFalse(result);
    }
}

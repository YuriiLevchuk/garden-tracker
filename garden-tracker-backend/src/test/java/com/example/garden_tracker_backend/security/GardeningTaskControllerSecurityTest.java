package com.example.garden_tracker_backend.security;

import com.example.garden_tracker_backend.dto.GardeningTaskRequest;
import com.example.garden_tracker_backend.model.*;
import com.example.garden_tracker_backend.repository.GardenRepository;
import com.example.garden_tracker_backend.repository.GardeningTaskRepository;
import com.example.garden_tracker_backend.repository.GardeningTaskTypeRepository;
import com.example.garden_tracker_backend.repository.UserRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.boot.resttestclient.autoconfigure.AutoConfigureRestTestClient;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.client.RestTestClient;
import tools.jackson.databind.ObjectMapper;

import java.time.Instant;
import java.util.Set;
import java.util.UUID;

import static com.example.garden_tracker_backend.TestConstants.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureRestTestClient
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
public class GardeningTaskControllerSecurityTest extends AuthTest {

    private static User DIFFERENT_USER = null;
    private final RestTestClient client;
    private final ObjectMapper objectMapper;
    private final GardenRepository gardenRepository;
    private final UserRepository userRepository;
    private final GardeningTaskRepository gardeningTaskRepository;
    private final GardeningTaskTypeRepository gardeningTaskTypeRepository;

    @Autowired
    public GardeningTaskControllerSecurityTest(UserRepository userRepository, PasswordEncoder passwordEncoder, RestTestClient client, ObjectMapper objectMapper, GardenRepository gardenRepository, GardeningTaskRepository gardeningTaskRepository, GardeningTaskTypeRepository gardeningTaskTypeRepository) {
        super(userRepository, passwordEncoder, client);
        this.client = client;
        this.objectMapper = objectMapper;
        this.gardenRepository = gardenRepository;
        this.userRepository = userRepository;
        this.gardeningTaskRepository = gardeningTaskRepository;
        this.gardeningTaskTypeRepository = gardeningTaskTypeRepository;
    }

    @BeforeAll
    public void createDifferentUser() {
        var user = User.builder()
                .email(TEST_EMAIL)
                .password(TEST_PASSWORD)
                .build();
        userRepository.save(user);
        DIFFERENT_USER = user;
    }

    @AfterEach
    public void afterEach() {
        gardeningTaskRepository.deleteAll();
        gardeningTaskTypeRepository.deleteAll();
        gardenRepository.deleteAll();
    }

    @Test
    public void givenValidAuthAndGardenBelongsToUser_whenCreateGardeningTask_thenStatusCreated() {
        var garden = Garden.builder()
                .name(TEST_GARDEN_NAME)
                .user(AUTH_USER)
                .build();
        gardenRepository.save(garden);
        var gardeningTaskType = GardeningTaskType.builder()
                .interactsWithPlants(false)
                .name(TEST_GARDENING_TASK_TYPE_NAME)
                .build();
        gardeningTaskTypeRepository.save(gardeningTaskType);
        client.post()
                .uri("/api/gardening-tasks")
                .header("Authorization", "Bearer " + jwt)
                .contentType(MediaType.APPLICATION_JSON)
                .body(objectMapper.writeValueAsString(new GardeningTaskRequest(
                        TEST_REALIZATION_TIME,
                        garden.getId(),
                        gardeningTaskType.getId(),
                        Set.of()
                )))
                .exchange()
                .expectStatus().isCreated();
    }

    @Test
    public void givenNoAuth_whenCreateGardeningTask_thenStatusUnauthorized() {
        client.post()
                .uri("/api/gardening-tasks")
                .contentType(MediaType.APPLICATION_JSON)
                .body(objectMapper.writeValueAsString(new GardeningTaskRequest(
                        TEST_REALIZATION_TIME,
                        1L,
                        1L,
                        Set.of()
                )))
                .exchange()
                .expectStatus().isUnauthorized();
    }

    @Test
    public void givenGardenDoesNotExist_whenCreateGardeningTask_thenStatusForbidden() {
        client.post()
                .uri("/api/gardening-tasks")
                .header("Authorization", "Bearer " + jwt)
                .contentType(MediaType.APPLICATION_JSON)
                .body(objectMapper.writeValueAsString(new GardeningTaskRequest(
                        TEST_REALIZATION_TIME,
                        1L,
                        1L,
                        Set.of()
                )))
                .exchange()
                .expectStatus().isForbidden();
    }

    @Test
    public void givenGardenBelongsToDifferentUser_whenCreateGardeningTask_thenStatusForbidden() {
        var garden = Garden.builder()
                .name(TEST_GARDEN_NAME)
                .user(DIFFERENT_USER)
                .build();
        gardenRepository.save(garden);
        client.post()
                .uri("/api/gardening-tasks")
                .header("Authorization", "Bearer " + jwt)
                .contentType(MediaType.APPLICATION_JSON)
                .body(objectMapper.writeValueAsString(new GardeningTaskRequest(
                        TEST_REALIZATION_TIME,
                        garden.getId(),
                        1L,
                        Set.of()
                )))
                .exchange()
                .expectStatus().isForbidden();
    }

    @Test
    public void givenValidAuthAndGardenBelongsToUser_whenGetAllGardeningTasks_thenStatusOk() {
        var garden = Garden.builder()
                .name(TEST_GARDEN_NAME)
                .user(AUTH_USER)
                .build();
        gardenRepository.save(garden);
        client.get()
                .uri("/api/gardening-tasks?garden_id=" + garden.getId())
                .header("Authorization", "Bearer " + jwt)
                .exchange()
                .expectStatus().isOk();
    }

    @Test
    public void givenNoAuth_whenGetAllGardeningTasks_thenStatusUnauthorized() {
        client.get()
                .uri("/api/gardening-tasks?garden_id=1")
                .exchange()
                .expectStatus().isUnauthorized();
    }

    @Test
    public void givenGardenDoesNotExist_whenGetAllGardeningTasks_thenStatusForbidden() {
        client.get()
                .uri("/api/gardening-tasks?garden_id=1")
                .header("Authorization", "Bearer " + jwt)
                .exchange()
                .expectStatus().isForbidden();
    }

    @Test
    public void givenGardenBelongsToDifferentUser_whenGetAllGardeningTasks_thenStatusForbidden() {
        var garden = Garden.builder()
                .name(TEST_GARDEN_NAME)
                .user(DIFFERENT_USER)
                .build();
        gardenRepository.save(garden);
        client.get()
                .uri("/api/gardening-tasks?garden_id=" + garden.getId())
                .header("Authorization", "Bearer " + jwt)
                .exchange()
                .expectStatus().isForbidden();
    }

    @Test
    public void givenValidAuthAndGardeningTaskBelongsToUser_whenDeleteGardeningTask_thenStatusNoContent() {
        var gardeningTask = GardeningTask.builder()
                .realizationTime(Instant.now())
                .user(AUTH_USER)
                .build();
        gardeningTaskRepository.save(gardeningTask);
        client.delete()
                .uri("/api/gardening-tasks/" + gardeningTask.getId())
                .header("Authorization", "Bearer " + jwt)
                .exchange()
                .expectStatus().isNoContent();
    }

    @Test
    public void givenNoAuth_whenDeleteGardeningTask_thenStatusUnauthorized() {
        client.delete()
                .uri("/api/gardening-tasks/" + UUID.randomUUID())
                .exchange()
                .expectStatus().isUnauthorized();
    }

    @Test
    public void givenGardeningTaskDoesNotExist_whenDeleteGardeningTask_thenStatusForbidden() {
        client.delete()
                .uri("/api/gardening-tasks/" + UUID.randomUUID())
                .header("Authorization", "Bearer " + jwt)
                .exchange()
                .expectStatus().isForbidden();
    }

    @Test
    public void givenGardeningTaskBelongsToDifferentUser_whenDeleteGardeningTask_thenStatusForbidden() {
        var gardeningTask = GardeningTask.builder()
                .realizationTime(Instant.now())
                .user(DIFFERENT_USER)
                .build();
        gardeningTaskRepository.save(gardeningTask);
        client.delete()
                .uri("/api/gardening-tasks/" + gardeningTask.getId())
                .header("Authorization", "Bearer " + jwt)
                .exchange()
                .expectStatus().isForbidden();
    }
}

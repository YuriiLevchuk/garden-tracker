package com.example.garden_tracker_backend.controller;

import com.example.garden_tracker_backend.dto.GardeningTaskRequest;
import com.example.garden_tracker_backend.dto.GardeningTaskResponse;
import com.example.garden_tracker_backend.dto.PlantRequest;
import com.example.garden_tracker_backend.dto.PlantResponse;
import com.example.garden_tracker_backend.security.JwtAuthenticationFilter;
import com.example.garden_tracker_backend.service.GardeningTaskService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.resttestclient.autoconfigure.AutoConfigureRestTestClient;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.FilterType;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.client.RestTestClient;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.Set;
import java.util.UUID;

import static org.mockito.Mockito.*;
import static com.example.garden_tracker_backend.TestConstants.*;

@WebMvcTest(value = GardeningTaskController.class, excludeFilters = @ComponentScan.Filter(
        type = FilterType.ASSIGNABLE_TYPE,
        classes = JwtAuthenticationFilter.class
))
@AutoConfigureMockMvc(addFilters = false)
@AutoConfigureRestTestClient
public class GardeningTaskControllerTest {

    @MockitoBean
    private GardeningTaskService gardeningTaskService;
    private final RestTestClient client;
    private final ObjectMapper objectMapper;

    @Autowired
    public GardeningTaskControllerTest(RestTestClient client, ObjectMapper objectMapper) {
        this.client = client;
        this.objectMapper = objectMapper;
    }

    @Test
    public void givenValidRequest_whenCreateGardeningTask_thenStatusCreated() {
        var request = new GardeningTaskRequest(TEST_REALIZATION_TIME, 1L, 1L, Set.of());
        var result = UUID.randomUUID();
        when(gardeningTaskService.createGardeningTask(request)).thenReturn(result);
        var response = client.post()
                .uri("/api/gardening-tasks")
                .contentType(MediaType.APPLICATION_JSON)
                .body(objectMapper.writeValueAsString(request))
                .exchange();
        response
                .expectStatus().isCreated()
                .expectBody().json(String.format("\"%s\"", result));
    }

    @Test
    public void givenInvalidRequest_whenCreatePlant_thenStatusBadRequest() {
        var request = new GardeningTaskRequest(TEST_REALIZATION_TIME, -1L, 1L, Set.of());
        var response = client.post()
                .uri("/api/gardening-tasks")
                .contentType(MediaType.APPLICATION_JSON)
                .body(objectMapper.writeValueAsString(request))
                .exchange();
        response
                .expectStatus().isBadRequest()
                .expectBody().jsonPath("message").isNotEmpty();
    }

    @Test
    public void givenValidGardenId_whenGetAllGardeningTasks_thenStatusOk() {
        var gardeningTasks = List.of(
                new GardeningTaskResponse(UUID.randomUUID(), TEST_REALIZATION_TIME, TEST_GARDENING_TASK_TYPE_NAME, TEST_CATEGORY_NAME, List.of())
        );
        when(gardeningTaskService.getAllGardeningTasks(1L)).thenReturn(gardeningTasks);
        var response = client.get()
                .uri("/api/gardening-tasks?garden_id=1")
                .exchange();
        response
                .expectStatus().isOk()
                .expectBody().json(objectMapper.writeValueAsString(gardeningTasks));
    }

    @Test
    public void givenNoGardenId_whenGetAllGardeningTasks_thenStatusOk() {
        var response = client.get()
                .uri("/api/gardening-tasks")
                .exchange();
        response
                .expectStatus().isBadRequest();
    }

    @Test
    public void givenNaNGardenId_whenGetAllGardeningTasks_thenStatusOk() {
        var response = client.get()
                .uri("/api/gardening-tasks?garden_id=invalid")
                .exchange();
        response
                .expectStatus().isBadRequest();
    }

    @Test
    public void givenNegativeGardenId_whenGetAllGardeningTasks_thenStatusOk() {
        var response = client.get()
                .uri("/api/gardening-tasks?garden_id=-1")
                .exchange();
        response
                .expectStatus().isBadRequest()
                .expectBody().jsonPath("message").isNotEmpty();
    }

    @Test
    public void givenValidGardeningTaskId_whenDeleteGardeningTask_thenStatusNoContent() {
        var response = client.delete()
                .uri("/api/gardening-tasks/" + UUID.randomUUID())
                .exchange();
        response
                .expectStatus().isNoContent();
    }

    @Test
    public void givenInvalidGardeningTaskId_whenDeleteGardeningTask_thenStatusBadRequest() {
        var response = client.delete()
                .uri("/api/gardening-tasks/invalid")
                .exchange();
        response
                .expectStatus().isBadRequest();
    }
}

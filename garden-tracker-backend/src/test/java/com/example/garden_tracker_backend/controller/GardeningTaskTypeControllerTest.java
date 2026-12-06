package com.example.garden_tracker_backend.controller;

import com.example.garden_tracker_backend.dto.GardeningTaskTypeResponse;
import com.example.garden_tracker_backend.security.JwtAuthenticationFilter;
import com.example.garden_tracker_backend.service.GardeningTaskTypeService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.resttestclient.autoconfigure.AutoConfigureRestTestClient;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.FilterType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.client.RestTestClient;
import tools.jackson.databind.ObjectMapper;

import java.util.List;

import static com.example.garden_tracker_backend.TestConstants.*;
import static org.mockito.Mockito.when;

@WebMvcTest(value = GardeningTaskTypeController.class, excludeFilters = @ComponentScan.Filter(
        type = FilterType.ASSIGNABLE_TYPE,
        classes = JwtAuthenticationFilter.class
))
@AutoConfigureMockMvc(addFilters = false)
@AutoConfigureRestTestClient
public class GardeningTaskTypeControllerTest {

    @MockitoBean
    private GardeningTaskTypeService gardeningTaskTypeService;
    private final RestTestClient client;
    private final ObjectMapper objectMapper;

    @Autowired
    public GardeningTaskTypeControllerTest(RestTestClient client, ObjectMapper objectMapper) {
        this.client = client;
        this.objectMapper = objectMapper;
    }

    @Test
    public void whenGetAllGardeningTaskTypes_thenStatusOk() {
        var gardeningTaskTypes = List.of(new GardeningTaskTypeResponse(1L, TEST_GARDENING_TASK_TYPE_NAME, false, TEST_CATEGORY_NAME));
        when(gardeningTaskTypeService.getAllGardeningTaskTypes()).thenReturn(gardeningTaskTypes);
        var response = client.get()
                .uri("/api/gardening-task-types")
                .exchange();
        response
                .expectStatus().isOk()
                .expectBody().json(objectMapper.writeValueAsString(gardeningTaskTypes));
    }
}

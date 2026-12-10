package com.example.garden_tracker_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Klasa startowa aplikacji Garden Tracker (Dziennik ogrodu).
 *
 * Uruchamia backend Spring Boot udostępniający REST API pod adresem /api.
 */
@SpringBootApplication
public class GardenTrackerBackendApplication {

	/**
	 * Punkt wejścia aplikacji.
	 *
	 * @param args argumenty wiersza poleceń przekazywane do Spring Boot
	 */
	public static void main(String[] args) {
		SpringApplication.run(GardenTrackerBackendApplication.class, args);
	}

}

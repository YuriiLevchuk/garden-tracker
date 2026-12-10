package com.example.garden_tracker_backend.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

/**
 * Gatunek rośliny, np. "Lavender" (tabela plant_types).
 *
 * Słownik wypełniany migracją V4.
 */
@Entity
@Table(name = "plant_types")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PlantType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    /** Rośliny tego gatunku. */
    @OneToMany(mappedBy = "plantType")
    private List<Plant> plants;
}

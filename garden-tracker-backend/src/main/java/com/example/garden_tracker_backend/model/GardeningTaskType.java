package com.example.garden_tracker_backend.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

/**
 * Typ pracy ogrodowej, np. "Water garden beds" (tabela gardening_task_types).
 *
 * Słownik wypełniany migracją V5.
 */
@Entity
@Table(name = "gardening_task_types")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GardeningTaskType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    /** Czy praca dotyczy konkretnych roślin (np. przycinanie), czy całego ogrodu (np. grabienie). */
    private Boolean interactsWithPlants;
    /** Kategoria typu pracy. */
    @ManyToOne
    private Category category;
    /** Prace tego typu. */
    @OneToMany(mappedBy = "gardeningTaskType")
    private List<GardeningTask> gardeningTasks;
}

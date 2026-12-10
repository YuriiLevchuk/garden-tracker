package com.example.garden_tracker_backend.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

/** Roślina w ogrodzie (tabela plants). */
@Entity
@Table(name = "plants")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Plant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    /** Liczba roślin. */
    private Integer quantity;
    /** Opcjonalny opis. */
    private String description;
    /** Ogród, w którym rośnie roślina. */
    @ManyToOne
    private Garden garden;
    /** Gatunek rośliny. */
    @ManyToOne
    private PlantType plantType;
    /** Prace wykonane przy roślinie. */
    @ManyToMany(mappedBy = "plants")
    private List<GardeningTask> gardeningTasks;
}

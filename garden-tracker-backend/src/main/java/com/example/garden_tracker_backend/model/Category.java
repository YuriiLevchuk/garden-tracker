package com.example.garden_tracker_backend.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

/**
 * Kategoria prac ogrodowych, np. "Spring Cleanup" (tabela categories).
 *
 * Słownik wypełniany migracją V3.
 */
@Entity
@Table(name = "categories")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    /** Typy prac należące do kategorii. */
    @OneToMany(mappedBy = "category")
    private List<GardeningTaskType> gardeningTaskTypes;
}

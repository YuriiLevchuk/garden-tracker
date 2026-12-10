package com.example.garden_tracker_backend.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

/** Wykonana praca ogrodowa - wpis w dzienniku ogrodu (tabela gardening_tasks). */
@Entity
@Table(name = "gardening_tasks")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GardeningTask {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    /** Czas wykonania pracy (UTC). */
    @Column(name = "realization_time")
    private Instant realizationTime;
    /** Użytkownik, który zapisał pracę. */
    @ManyToOne
    private User user;
    /** Ogród, w którym wykonano pracę. */
    @ManyToOne
    private Garden garden;
    /** Typ wykonanej pracy. */
    @ManyToOne
    private GardeningTaskType gardeningTaskType;
    /** Rośliny, których dotyczy praca (tabela łącząca gardening_tasks_plants). */
    @ManyToMany
    @JoinTable(name = "gardening_tasks_plants",
            joinColumns = @JoinColumn(name = "gardening_task_id"),
            inverseJoinColumns = @JoinColumn(name = "plant_id"))
    private List<Plant> plants;
}

package com.example.garden_tracker_backend.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

/** Ogród użytkownika (tabela gardens). */
@Entity
@Table(name = "gardens")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Garden {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    /** Nazwa ogrodu, unikalna wśród ogrodów jednego użytkownika. */
    private String name;
    /** Właściciel ogrodu. */
    @ManyToOne
    private User user;
    /** Rośliny w ogrodzie. */
    @OneToMany(mappedBy = "garden")
    private List<Plant> plants;
    /** Prace wykonane w ogrodzie. */
    @OneToMany(mappedBy = "garden")
    private List<GardeningTask> gardeningTasks;
}

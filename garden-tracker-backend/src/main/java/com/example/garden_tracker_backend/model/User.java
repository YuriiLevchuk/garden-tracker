package com.example.garden_tracker_backend.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

/** Użytkownik aplikacji (tabela users). */
@Entity
@Table(name = "users")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    /** Adres e-mail, służy jako login; unikalny. */
    private String email;
    /** Hash hasła (BCrypt). */
    private String password;
    /** Ogrody użytkownika. */
    @OneToMany(mappedBy = "user")
    private List<Garden> gardens;
    /** Prace zapisane przez użytkownika. */
    @OneToMany(mappedBy = "user")
    private List<GardeningTask> gardeningTasks;
}

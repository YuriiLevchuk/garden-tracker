package com.example.garden_tracker_backend.repository;

import com.example.garden_tracker_backend.model.PlantType;
import org.springframework.data.jpa.repository.JpaRepository;

/** Dostęp do słownika gatunków roślin (tabela plant_types). */
public interface PlantTypeRepository extends JpaRepository<PlantType, Long> {

}

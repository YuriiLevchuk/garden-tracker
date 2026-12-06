CREATE TABLE plants(
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    quantity INT NOT NULL,
    description VARCHAR,
    garden_id INT REFERENCES gardens(id),
    plant_type_id INT REFERENCES plant_types(id)
);
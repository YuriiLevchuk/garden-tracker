CREATE TABLE gardening_tasks_plants(
    gardening_task_id UUID REFERENCES gardening_tasks(id) ON DELETE CASCADE,
    plant_id INT REFERENCES plants(id) ON DELETE CASCADE,
    PRIMARY KEY(gardening_task_id, plant_id)
);
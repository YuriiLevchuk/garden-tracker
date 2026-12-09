ALTER TABLE gardening_tasks
    DROP CONSTRAINT gardening_tasks_garden_id_fkey,
    ADD CONSTRAINT gardening_tasks_garden_id_fkey
        FOREIGN KEY (garden_id) REFERENCES gardens(id) ON DELETE CASCADE;

ALTER TABLE plants
    DROP CONSTRAINT plants_garden_id_fkey,
    ADD CONSTRAINT plants_garden_id_fkey
        FOREIGN KEY (garden_id) REFERENCES gardens(id) ON DELETE CASCADE;

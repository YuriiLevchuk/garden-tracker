CREATE TABLE gardening_task_types(
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR NOT NULL,
    interacts_with_plants BOOLEAN NOT NULL,
    category_id INT REFERENCES categories(id)
);

INSERT INTO gardening_task_types (name, interacts_with_plants, category_id) VALUES
-- Spring Cleanup (id = 1)
('Rake winter debris from lawn', FALSE, 1),
('Remove dead foliage from perennials', TRUE, 1),
('Clean up garden beds', FALSE, 1),
('Uncover plants after winter', TRUE, 1),
('Edge flower beds', FALSE, 1),

-- Summer Maintenance (id = 2)
('Deadhead spent flowers', TRUE, 2),
('Water garden beds', FALSE, 2), -- General watering, not a specific plant
('Mulch planting beds', FALSE, 2),
('Weed flower beds', FALSE, 2),
('Support tall plants with stakes', TRUE, 2),

-- Autumn Cleanup (id = 3)
('Collect fallen leaves', FALSE, 3),
('Cut back perennials', TRUE, 3),
('Clean out gutters', FALSE, 3),
('Store garden tools for winter', FALSE, 3),
('Harvest vegetables', TRUE, 3),

-- Winter Protection (id = 4)
('Wrap trees with protective covers', TRUE, 4),
('Insulate sensitive plants', TRUE, 4),
('Spread winter mulch', FALSE, 4),
('Protect pots from frost', FALSE, 4),
('Shake snow off branches', TRUE, 4),

-- Seasonal Garden Work (id = 5)
('Change seasonal plant displays', TRUE, 5), -- Usually implies swapping out specific plants
('Prepare garden for new season', FALSE, 5),
('Inspect garden after winter', FALSE, 5),
('Adjust irrigation schedule for season', FALSE, 5),
('Plan seasonal planting schedule', FALSE, 5),

-- Planting and Transplanting (id = 6)
('Plant flower bulbs', TRUE, 6),
('Plant annual flowers', TRUE, 6),
('Transplant seedlings outdoors', TRUE, 6),
('Plant trees and shrubs', TRUE, 6),
('Divide overgrown perennials', TRUE, 6),

-- Pruning and Shaping (id = 7)
('Prune roses', TRUE, 7),
('Trim hedges', TRUE, 7),
('Shape shrubs', TRUE, 7),
('Remove dead branches', TRUE, 7),
('Prune fruit trees', TRUE, 7),

-- Fertilizing and Plant Protection (id = 8)
('Apply spring fertilizer', FALSE, 8), -- Often applied to beds/lawn generally
('Spread compost around plants', TRUE, 8),
('Apply fungicide treatment', TRUE, 8),
('Fertilize lawn', FALSE, 8),
('Check soil pH and adjust', FALSE, 8),

-- Lawn Mowing and Care (id = 9)
('Mow the lawn', FALSE, 9),
('Aerate the lawn', FALSE, 9),
('Overseed bare patches', FALSE, 9),
('Edge lawn borders', FALSE, 9),
('Scarify the lawn', FALSE, 9),

-- Watering and Irrigation (id = 10)
('Set up irrigation system', FALSE, 10),
('Water newly planted trees', TRUE, 10),
('Check drip lines for leaks', FALSE, 10),
('Adjust watering frequency', FALSE, 10),
('Winterize irrigation system', FALSE, 10),

-- Garden Structures Construction and Maintenance (id = 11)
('Build raised garden beds', FALSE, 11),
('Repair garden fence', FALSE, 11),
('Install garden trellis', FALSE, 11),
('Maintain garden shed', FALSE, 11),
('Build garden path', FALSE, 11),

-- Composting and Waste Management (id = 12)
('Turn compost pile', FALSE, 12),
('Add kitchen scraps to compost', FALSE, 12),
('Collect garden waste for composting', FALSE, 12),
('Harvest finished compost', FALSE, 12),
('Set up compost bin', FALSE, 12),

-- Pest Control (id = 13)
('Inspect plants for pests', TRUE, 13),
('Set up slug traps', FALSE, 13),
('Apply organic pest repellent', TRUE, 13),
('Introduce beneficial insects', TRUE, 13),
('Remove pest-infested plants', TRUE, 13),

-- Soil Preparation (id = 14)
('Dig over garden beds', FALSE, 14),
('Test soil quality', FALSE, 14),
('Mix in organic matter', FALSE, 14),
('Level and rake soil', FALSE, 14),
('Remove weeds before planting', FALSE, 14),

-- Garden Design and Landscaping (id = 15)
('Draw garden layout plan', FALSE, 15),
('Select plants for new border', TRUE, 15),
('Arrange decorative stones', FALSE, 15),
('Design patio planting scheme', TRUE, 15),
('Install garden lighting', FALSE, 15);
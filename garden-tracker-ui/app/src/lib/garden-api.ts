import { apiFetch } from "@/lib/auth-api";

// These types match the backend DTOs.
export type User = {
  id: number;
  email: string;
};

export type Garden = {
  id: number;
  name: string;
};

export type PlantType = {
  id: number;
  name: string;
};

export type Plant = {
  id: number;
  plantType: string;
};

// The backend has no work log endpoints yet, so plants have no tasks for now.
export type Category = {
  id: number;
  name: string;
};

export type GardeningTaskType = {
  id: number;
  name: string;
  category: Category;
};

export type GardeningTask = {
  id: string;
  realizationTime: string;
  gardeningTaskType: GardeningTaskType;
  plants: Plant[];
};

export function getGardens(): Promise<Garden[]> {
  return apiFetch("/api/gardens");
}

// Returns the id of the new garden.
export function createGarden(name: string): Promise<number> {
  return apiFetch("/api/gardens", { method: "POST", body: { name } });
}

export function getPlants(gardenId: number): Promise<Plant[]> {
  return apiFetch(`/api/plants?garden_id=${gardenId}`);
}

// Returns the id of the new plant.
export function createPlant(gardenId: number, plantTypeId: number): Promise<number> {
  return apiFetch("/api/plants", { method: "POST", body: { gardenId, plantTypeId } });
}

export function getPlantTypes(): Promise<PlantType[]> {
  return apiFetch("/api/plant-types");
}

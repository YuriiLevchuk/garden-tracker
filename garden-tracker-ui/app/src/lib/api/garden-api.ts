import { apiFetch } from "@/lib/api/auth-api";

export type { User } from "@/lib/api/shared/types";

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

export function createGarden(name: string): Promise<number> {
  return apiFetch("/api/gardens", { method: "POST", body: { name } });
}

export function getPlants(gardenId: number): Promise<Plant[]> {
  return apiFetch(`/api/plants?garden_id=${gardenId}`);
}

export function createPlant(gardenId: number, plantTypeId: number): Promise<number> {
  return apiFetch("/api/plants", { method: "POST", body: { gardenId, plantTypeId } });
}

export function getPlantTypes(): Promise<PlantType[]> {
  return apiFetch("/api/plant-types");
}

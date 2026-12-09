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
  quantity: number;
  description: string | null;
  plantType: string;
};

export type CreatePlantInput = {
  gardenId: number;
  plantTypeId: number;
  quantity: number;
  description?: string;
};

export type Category = {
  id: number;
  name: string;
};

export type GardeningTaskType = {
  id: number;
  name: string;
  interactsWithPlants: boolean;
  category: string;
};

export type GardeningTask = {
  id: string;
  realizationTime: string;
  gardeningTaskType: string;
  category: string;
  plants: Plant[];
};

export type CreateGardeningTaskInput = {
  realizationTime: string;
  gardenId: number;
  gardeningTaskTypeId: number;
  plantIds: number[];
};

export function getGardens(): Promise<Garden[]> {
  return apiFetch("/api/gardens");
}

export function createGarden(name: string): Promise<number> {
  return apiFetch("/api/gardens", { method: "POST", body: { name } });
}

export function deleteGarden(id: number): Promise<void> {
  return apiFetch(`/api/gardens/${id}`, { method: "DELETE" });
}

export function getPlants(gardenId: number): Promise<Plant[]> {
  return apiFetch(`/api/plants?garden_id=${gardenId}`);
}

export function createPlant(input: CreatePlantInput): Promise<number> {
  return apiFetch("/api/plants", { method: "POST", body: input });
}

export function deletePlant(id: number): Promise<void> {
  return apiFetch(`/api/plants/${id}`, { method: "DELETE" });
}

export function getPlantTypes(): Promise<PlantType[]> {
  return apiFetch("/api/plant-types");
}

export function getGardeningTasks(gardenId: number): Promise<GardeningTask[]> {
  return apiFetch(`/api/gardening-tasks?garden_id=${gardenId}`);
}

export function getGardeningTaskTypes(): Promise<GardeningTaskType[]> {
  return apiFetch("/api/gardening-task-types");
}

export function createGardeningTask(input: CreateGardeningTaskInput): Promise<string> {
  return apiFetch("/api/gardening-tasks", { method: "POST", body: input });
}

export function deleteGardeningTask(id: string): Promise<void> {
  return apiFetch(`/api/gardening-tasks/${id}`, { method: "DELETE" });
}

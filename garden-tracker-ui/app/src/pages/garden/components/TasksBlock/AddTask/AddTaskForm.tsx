import { useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button.tsx";
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import type { GardeningTaskType, Plant } from "@/lib/api/garden-api.ts";

type AddTaskFormProps = {
  gardenName: string;
  plants: Plant[] | undefined;
  lockedPlant?: Plant;
  taskTypes: GardeningTaskType[] | null;
  taskTypesError: Error | null;
  pending: boolean;
  onRetryTaskTypes: () => void;
  onSubmit: (input: { realizationTime: string; gardeningTaskTypeId: number; plantIds: number[] }) => Promise<void>;
};

export function AddTaskForm({
  gardenName,
  plants,
  lockedPlant,
  taskTypes,
  taskTypesError,
  pending,
  onRetryTaskTypes,
  onSubmit,
}: AddTaskFormProps) {
  const [taskTypeId, setTaskTypeId] = useState("");
  const [plantIds, setPlantIds] = useState<number[]>(lockedPlant ? [lockedPlant.id] : []);
  const [plantError, setPlantError] = useState<string | null>(null);
  const selectedTaskType = taskTypes?.find((taskType) => taskType.id === Number(taskTypeId));

  function togglePlant(plantId: number) {
    setPlantIds((current) => current.includes(plantId)
      ? current.filter((id) => id !== plantId)
      : [...current, plantId]);
    setPlantError(null);
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedTaskType) return;
    if (selectedTaskType.interactsWithPlants && plantIds.length === 0) {
      setPlantError("Choose at least one plant for this task.");
      return;
    }

    const form = new FormData(event.currentTarget);
    await onSubmit({
      realizationTime: String(form.get("realizationTime")),
      gardeningTaskTypeId: selectedTaskType.id,
      plantIds: selectedTaskType.interactsWithPlants ? (lockedPlant ? [lockedPlant.id] : plantIds) : [],
    });
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <DialogHeader>
        <DialogTitle>Add task</DialogTitle>
        <DialogDescription>Schedule work for {gardenName}.</DialogDescription>
      </DialogHeader>

      <div className="grid gap-4">
        <div>
          <Label htmlFor="task-type" className="text-xs">Task type</Label>
          <select
            id="task-type"
            required
            value={taskTypeId}
            disabled={pending || taskTypes === null}
            onChange={(event) => {
              setTaskTypeId(event.target.value);
              setPlantIds(lockedPlant ? [lockedPlant.id] : []);
              setPlantError(null);
            }}
            className="mt-1.5 h-8 w-full rounded-lg border border-input bg-transparent px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"
          >
            <option value="" disabled>{taskTypes === null ? "Loading..." : "Choose a task type"}</option>
            {taskTypes?.filter((taskType) => !lockedPlant || taskType.interactsWithPlants).map((taskType) => (
              <option key={taskType.id} value={taskType.id}>{taskType.name} ({taskType.category})</option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="realization-time" className="text-xs">Scheduled date and time</Label>
          <Input id="realization-time" name="realizationTime" type="datetime-local" required disabled={pending || taskTypes === null} className="mt-1.5" />
        </div>

        {selectedTaskType?.interactsWithPlants && lockedPlant ? (
          <div>
            <Label className="text-xs">Plant</Label>
            <p className="mt-1 text-sm">{lockedPlant.plantType}</p>
          </div>
        ) : selectedTaskType?.interactsWithPlants && (
          <fieldset disabled={pending || plants === undefined}>
            <legend className="text-xs font-medium">Plants</legend>
            <p className="mt-1 text-xs text-muted-foreground">Choose the plants this task applies to.</p>
            {plants?.length === 0 ? (
              <p className="mt-2 text-xs text-destructive">Add a plant before scheduling this task.</p>
            ) : (
              <div className="mt-2 grid gap-2">
                {plants?.map((plant) => (
                  <label key={plant.id} className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={plantIds.includes(plant.id)} onChange={() => togglePlant(plant.id)} />
                    {plant.plantType}
                  </label>
                ))}
              </div>
            )}
            {plantError && <p role="alert" className="mt-2 text-xs text-destructive">{plantError}</p>}
          </fieldset>
        )}

        {taskTypesError && (
          <div role="alert" className="flex items-center justify-between gap-2 text-xs text-destructive">
            <span>{taskTypesError.message}</span>
            <Button type="button" variant="outline" size="xs" onClick={onRetryTaskTypes}>Retry</Button>
          </div>
        )}
      </div>

      <DialogFooter>
        <Button type="submit" disabled={pending || taskTypes === null || !selectedTaskType || (selectedTaskType.interactsWithPlants && plants === undefined)} className="bg-green-700 text-white hover:bg-green-800">
          Add task
        </Button>
      </DialogFooter>
    </form>
  );
}

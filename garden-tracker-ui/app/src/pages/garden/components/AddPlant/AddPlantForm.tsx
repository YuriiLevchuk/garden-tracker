import type { SubmitEvent } from "react";
import { Button } from "@/components/ui/button.tsx";
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import type { PlantType } from "@/lib/api/garden-api.ts";

type AddPlantFormProps = {
  gardenName: string;
  plantTypes: PlantType[] | null;
  plantTypesError: Error | null;
  mutationError: Error | null;
  pending: boolean;
  onRetryPlantTypes: () => void;
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
};

export function AddPlantForm({
  gardenName,
  plantTypes,
  plantTypesError,
  mutationError,
  pending,
  onRetryPlantTypes,
  onSubmit,
}: AddPlantFormProps) {
  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <DialogHeader>
        <DialogTitle>Add plant</DialogTitle>
        <DialogDescription>Add a plant to {gardenName}.</DialogDescription>
      </DialogHeader>

      <div className="grid gap-4">
        <div>
          <Label htmlFor="plant-type" className="text-xs">Plant type</Label>
          <select
            id="plant-type"
            name="plantTypeId"
            required
            disabled={pending || plantTypes === null}
            defaultValue=""
            className="mt-1.5 h-8 w-full rounded-lg border border-input bg-transparent px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"
          >
            <option value="" disabled>{plantTypes === null ? "Loading..." : "Choose a plant type"}</option>
            {plantTypes?.map((plantType) => (
              <option key={plantType.id} value={plantType.id}>{plantType.name}</option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="plant-quantity" className="text-xs">Quantity</Label>
          <Input
            id="plant-quantity"
            name="quantity"
            type="number"
            min={1}
            step={1}
            defaultValue={1}
            required
            disabled={pending}
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="plant-description" className="text-xs">Description <span className="text-muted-foreground">(optional)</span></Label>
          <textarea
            id="plant-description"
            name="description"
            rows={3}
            disabled={pending}
            className="mt-1.5 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 dark:bg-input/30"
          />
        </div>

        {plantTypesError && (
          <div role="alert" className="flex items-center justify-between gap-2 text-xs text-destructive">
            <span>{plantTypesError.message}</span>
            <Button type="button" variant="outline" size="xs" onClick={onRetryPlantTypes}>Retry</Button>
          </div>
        )}
        {mutationError && <p role="alert" className="text-xs text-destructive">{mutationError.message}</p>}
      </div>

      <DialogFooter>
        <Button type="submit" disabled={pending || plantTypes === null} className="bg-green-700 text-white hover:bg-green-800">
          Add plant
        </Button>
      </DialogFooter>
    </form>
  );
}

import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { createPlant, type Garden } from "@/lib/api/garden-api";
import { usePlantTypes } from "@/hooks/data/usePlantTypes";

type AddPlantButtonProps = {
  garden: Garden;
  onCreated: () => void;
};

export function AddPlantButton({ garden, onCreated }: AddPlantButtonProps) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const { plantTypes, error: plantTypesError } = usePlantTypes(open);

  function handleOpenChange(next: boolean) {
    setOpen(next);
    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError(null);
    setPending(true);
    try {
      await createPlant(garden.id, Number(form.get("plantTypeId")));
      setOpen(false);
      onCreated();
    } catch (cause) {
      setError((cause as Error).message);
    } finally {
      setPending(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            type="button"
            aria-label="Add plant"
            size="icon-lg"
            className="fixed right-4 bottom-4 z-20 rounded-lg bg-neutral-900 text-white shadow-lg hover:bg-neutral-700 sm:right-6 sm:bottom-6"
          />
        }
      >
        <Plus aria-hidden="true" className="size-5" />
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Add plant</DialogTitle>
            <DialogDescription>Add a plant to {garden.name}.</DialogDescription>
          </DialogHeader>

          <div>
            <Label htmlFor="plant-type" className="text-xs">Plant type</Label>
            <select
              id="plant-type"
              name="plantTypeId"
              required
              disabled={plantTypes === null}
              defaultValue=""
              className="mt-1.5 h-8 w-full rounded-lg border border-input bg-transparent px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"
            >
              <option value="" disabled>{plantTypes === null ? "Loading..." : "Choose a plant type"}</option>
              {plantTypes?.map((plantType) => (
                <option key={plantType.id} value={plantType.id}>{plantType.name}</option>
              ))}
            </select>
            {(error || plantTypesError) && <p role="alert" className="mt-2 text-xs text-destructive">{error ?? plantTypesError?.message}</p>}
          </div>

          <DialogFooter>
            <Button type="submit" disabled={pending || plantTypes === null} className="bg-green-700 text-white hover:bg-green-800">
              Add plant
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

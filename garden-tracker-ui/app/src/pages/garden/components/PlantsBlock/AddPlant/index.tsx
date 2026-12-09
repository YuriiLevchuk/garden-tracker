import { useState, type SubmitEvent } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog.tsx";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card.tsx";
import { message } from "@/components/ui/toast.tsx";
import type { Garden } from "@/lib/api/garden-api.ts";
import { usePlantTypes } from "@/hooks/data/plants/usePlantTypes.ts";
import { useCreatePlant } from "@/hooks/data/plants/useCreatePlant.ts";
import { AddPlantForm } from "@/pages/garden/components/PlantsBlock/AddPlant/AddPlantForm.tsx";

type AddPlantButtonProps = {
  garden: Garden;
  onCreated: () => void;
};

export function AddPlantButton({ garden, onCreated }: AddPlantButtonProps) {
  const [open, setOpen] = useState(false);
  const { plantTypes, error: plantTypesError, reload: reloadPlantTypes } = usePlantTypes(open);
  const { submit, pending } = useCreatePlant();

  function handleOpenChange(next: boolean) {
    setOpen(next);
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const description = String(form.get("description") ?? "").trim();
    const result = await submit({
      gardenId: garden.id,
      plantTypeId: Number(form.get("plantTypeId")),
      quantity: Number(form.get("quantity")),
      description: description || undefined,
    });
    if (!result.created) {
      message.error("Could not add plant", result.error.message);
      return;
    }

    formElement.reset();
    setOpen(false);
    onCreated();
    message.info("Plant added", `Added to ${garden.name}.`);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <HoverCard>
        <HoverCardTrigger
          render={
            <DialogTrigger
              render={
                <Button
                  type="button"
                  aria-label="Add plant"
                  size="icon-lg"
                  className="
                    fixed right-4 bottom-4 z-20 rounded-lg shadow-lg sm:right-6 sm:bottom-6
                    bg-green-700 text-white hover:bg-green-800
                   "
                />
              }
            >
              <Plus aria-hidden="true" className="size-5" />
            </DialogTrigger>
          }
        />
        <HoverCardContent side="left" align="end">
          <p className="font-medium">Add plant</p>
          <p className="mt-1 text-xs text-muted-foreground">Add a plant to {garden.name}.</p>
        </HoverCardContent>
      </HoverCard>
      <DialogContent>
        <AddPlantForm
          gardenName={garden.name}
          plantTypes={plantTypes}
          plantTypesError={plantTypesError}
          pending={pending}
          onRetryPlantTypes={reloadPlantTypes}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}

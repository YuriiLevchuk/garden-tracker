import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog.tsx";
import { message } from "@/components/ui/toast.tsx";
import { useCreateGardeningTask } from "@/hooks/data/tasks/useCreateGardeningTask.ts";
import { useGardeningTaskTypes } from "@/hooks/data/tasks/useGardeningTaskTypes.ts";
import type { Garden, Plant } from "@/lib/api/garden-api.ts";
import { AddTaskForm } from "@/pages/garden/components/TasksBlock/AddTask/AddTaskForm.tsx";

type AddTaskDialogProps = {
  garden: Garden;
  plants: Plant[] | undefined;
  lockedPlant?: Plant;
  onCreated: () => void;
};

export function AddTaskDialog({ garden, plants, lockedPlant, onCreated }: AddTaskDialogProps) {
  const [open, setOpen] = useState(false);
  const { taskTypes, error: taskTypesError, reload: reloadTaskTypes } = useGardeningTaskTypes(open);
  const { submit, pending } = useCreateGardeningTask();

  async function handleSubmit(input: { realizationTime: string; gardeningTaskTypeId: number; plantIds: number[] }) {
    const result = await submit({
      ...input,
      gardenId: garden.id,
      realizationTime: new Date(input.realizationTime).toISOString(),
    });
    if (!result.created) {
      message.error("Could not add task", result.error.message);
      return;
    }

    setOpen(false);
    onCreated();
    message.info("Task added", `Added to ${garden.name}.`);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button type="button" size="sm" />}>
        <Plus aria-hidden="true" />
        Add task
      </DialogTrigger>
      <DialogContent>
        <AddTaskForm
          gardenName={garden.name}
          plants={plants}
          lockedPlant={lockedPlant}
          taskTypes={taskTypes}
          taskTypesError={taskTypesError}
          pending={pending}
          onRetryTaskTypes={reloadTaskTypes}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}

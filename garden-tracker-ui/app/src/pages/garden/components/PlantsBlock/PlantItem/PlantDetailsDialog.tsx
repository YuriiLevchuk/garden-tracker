import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Calendar } from "@/components/ui/calendar.tsx";
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.tsx";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item.tsx";
import { message } from "@/components/ui/toast.tsx";
import { useDeletePlant } from "@/hooks/data/plants/useDeletePlant.ts";
import { useDeleteGardeningTask } from "@/hooks/data/tasks/useDeleteGardeningTask.ts";
import type { Garden, GardeningTask, Plant } from "@/lib/api/garden-api.ts";
import { AddTaskDialog } from "@/pages/garden/components/TasksBlock/AddTask";

type FlowerDetailsDialogProps = {
  plant: Plant;
  tasks: GardeningTask[];
  garden: Garden;
  onDeleted: () => void;
  onTasksChanged: () => void;
};

export function PlantDetailsDialog({ plant, tasks, garden, onDeleted, onTasksChanged }: FlowerDetailsDialogProps) {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [confirmingTaskId, setConfirmingTaskId] = useState<string | null>(null);
  const { remove: removePlant, pending: plantDeletePending } = useDeletePlant();
  const { remove: removeTask, pending: taskDeletePending } = useDeleteGardeningTask();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const overdueDates = tasks
    .filter((task) => new Date(task.realizationTime) < today)
    .map((task) => toCalendarDate(task.realizationTime));
  const upcomingDates = tasks
    .filter((task) => new Date(task.realizationTime) >= today)
    .map((task) => toCalendarDate(task.realizationTime));
  const visibleTasks = selectedDate
    ? tasks.filter((task) => isSameDay(toCalendarDate(task.realizationTime), selectedDate))
    : tasks;

  async function handleDelete() {
    const result = await removePlant(plant.id);
    if (!result.deleted) {
      message.error("Could not delete plant", result.error.message);
      return;
    }

    onDeleted();
    message.info("Plant deleted", `${plant.plantType} was deleted.`);
  }

  async function handleTaskDelete(task: GardeningTask) {
    const result = await removeTask(task.id);
    if (!result.deleted) {
      message.error("Could not delete task", result.error.message);
      return;
    }

    setConfirmingTaskId(null);
    onTasksChanged();
    message.info("Task deleted", `${task.gardeningTaskType} was deleted.`);
  }

  return (
    <DialogContent className="max-w-4xl gap-0 overflow-x-hidden p-0 sm:max-w-4xl">
      <DialogHeader className="p-5 pr-14 sm:p-6 sm:pr-14">
        <div className="flex items-center gap-2">
          <DialogTitle className="text-xl">{plant.plantType}</DialogTitle>
          <Button type="button" variant="ghost" size="icon-xs" aria-label={`Delete ${plant.plantType}`} onClick={() => setConfirmingDelete(true)}>
            <Trash2 aria-hidden="true" />
          </Button>
        </div>
        <DialogDescription>{plant.plantType}</DialogDescription>
        {confirmingDelete && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs text-destructive">Delete this plant?</span>
            <Button type="button" variant="ghost" size="xs" disabled={plantDeletePending} onClick={() => setConfirmingDelete(false)}>Cancel</Button>
            <Button type="button" variant="destructive" size="xs" disabled={plantDeletePending} onClick={handleDelete}>Delete</Button>
          </div>
        )}
      </DialogHeader>

      <div className="grid gap-5 border-t border-border p-5 sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:gap-6">
        <section aria-labelledby="tasks-heading" className="overflow-hidden rounded-lg border border-border">
          <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
            <h2 id="tasks-heading" className="text-sm font-semibold">Tasks</h2>
            <AddTaskDialog garden={garden} plants={[plant]} lockedPlant={plant} onCreated={onTasksChanged} />
          </div>
          <ItemGroup className="gap-0 p-1">
            {visibleTasks.length === 0 ? (
              <p className="px-3 py-4 text-xs text-muted-foreground">{selectedDate ? "No tasks scheduled for this date." : "No tasks scheduled for this plant."}</p>
            ) : visibleTasks.map((task) => {
              const isOverdue = new Date(task.realizationTime) < new Date();
              const date = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(new Date(task.realizationTime));

              return (
                <Item key={task.id} size="sm" className="rounded-md px-3 py-2">
                  <ItemContent>
                    <ItemTitle className="text-xs">{task.gardeningTaskType}</ItemTitle>
                    <ItemDescription className="text-xs">{isOverdue ? "Overdue" : "Upcoming"} ({date})</ItemDescription>
                  </ItemContent>
                  <ItemActions className="gap-1">
                    <span aria-hidden="true" className={`size-2.5 rounded-full ${isOverdue ? "bg-destructive" : "bg-yellow-500"}`} />
                    {confirmingTaskId === task.id ? (
                      <span className="flex items-center gap-1">
                        <Button type="button" variant="ghost" size="xs" disabled={taskDeletePending} onClick={() => setConfirmingTaskId(null)}>Cancel</Button>
                        <Button type="button" variant="destructive" size="xs" disabled={taskDeletePending} onClick={() => handleTaskDelete(task)}>Delete</Button>
                      </span>
                    ) : (
                      <Button type="button" variant="ghost" size="icon-xs" aria-label={`Delete ${task.gardeningTaskType}`} onClick={() => setConfirmingTaskId(task.id)}>
                        <Trash2 aria-hidden="true" />
                      </Button>
                    )}
                  </ItemActions>
                </Item>
              );
            })}
          </ItemGroup>
        </section>

        <section aria-labelledby="schedule-heading" className="overflow-hidden rounded-lg border border-border">
          <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
            <h2 id="schedule-heading" className="text-sm font-semibold">Schedule</h2>
            {selectedDate && <Button type="button" variant="ghost" size="xs" onClick={() => setSelectedDate(undefined)}>Show all</Button>}
          </div>
          <Calendar
            fixedWeeks
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            modifiers={{ overdue: overdueDates, upcoming: upcomingDates }}
            className="w-full p-0 [--cell-size:--spacing(10)]"
          />
          <div className="flex justify-center gap-3 border-t border-border px-3 py-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><span aria-hidden="true" className="size-2 rounded-full bg-destructive" />Overdue</span>
            <span className="flex items-center gap-1"><span aria-hidden="true" className="size-2 rounded-full bg-amber-500" />Upcoming</span>
          </div>
        </section>
      </div>
    </DialogContent>
  );
}

function toCalendarDate(value: string) {
  const date = new Date(value);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(first: Date, second: Date) {
  return first.getFullYear() === second.getFullYear()
    && first.getMonth() === second.getMonth()
    && first.getDate() === second.getDate();
}

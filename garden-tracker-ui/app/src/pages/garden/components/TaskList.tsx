import { CalendarDays, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { message } from "@/components/ui/toast";
import { useDeleteGardeningTask } from "@/hooks/data/tasks/useDeleteGardeningTask";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import type { GardeningTask } from "@/lib/api/garden-api";

type TaskListProps = {
  tasks: GardeningTask[] | undefined;
  onDeleted: () => void;
};

export function TaskList({ tasks, onDeleted }: TaskListProps) {
  const [confirmingTaskId, setConfirmingTaskId] = useState<string | null>(null);
  const { remove, pending } = useDeleteGardeningTask();
  const sortedTasks = tasks === undefined
    ? undefined
    : [...tasks].sort((left, right) => new Date(left.realizationTime).getTime() - new Date(right.realizationTime).getTime());

  async function handleDelete(task: GardeningTask) {
    const result = await remove(task.id);
    if (!result.deleted) {
      message.error("Could not delete task", result.error.message);
      return;
    }

    setConfirmingTaskId(null);
    onDeleted();
    message.info("Task deleted", `${task.gardeningTaskType} was deleted.`);
  }

  return (
    <section aria-label="Tasks">
      {sortedTasks === undefined ? (
        <p className="text-sm text-muted-foreground">Loading tasks...</p>
      ) : sortedTasks.length === 0 ? (
        <p className="text-sm text-muted-foreground">No tasks here yet.</p>
      ) : (
        <ItemGroup className="rounded-lg border border-border p-1">
          {sortedTasks.map((task) => {
          const isOverdue = new Date(task.realizationTime) < new Date();
          const date = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(new Date(task.realizationTime));
          const plantLabel = task.plants.length === 0
            ? "Garden task"
            : task.plants.map((plant) => plant.plantType).join(", ");

          return (
            <Item key={task.id} variant="outline" className="border-0 px-3 py-2">
              <ItemMedia variant="icon"><CalendarDays aria-hidden="true" /></ItemMedia>
              <ItemContent>
                <ItemTitle>{task.gardeningTaskType}</ItemTitle>
                <ItemDescription>{task.category} · {plantLabel}</ItemDescription>
              </ItemContent>
              <ItemActions className="gap-2 text-right text-xs text-muted-foreground">
                <span className={isOverdue ? "text-destructive" : undefined}>{isOverdue ? "Overdue" : "Upcoming"}</span>
                <span>{date}</span>
                {confirmingTaskId === task.id ? (
                  <span className="flex items-center gap-1">
                    <Button type="button" variant="ghost" size="xs" disabled={pending} onClick={() => setConfirmingTaskId(null)}>Cancel</Button>
                    <Button type="button" variant="destructive" size="xs" disabled={pending} onClick={() => handleDelete(task)}>Delete</Button>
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
      )}
    </section>
  );
}

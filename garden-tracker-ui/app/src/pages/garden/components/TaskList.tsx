import { CalendarDays } from "lucide-react";
import type { ReactNode } from "react";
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
  action?: ReactNode;
};

export function TaskList({ tasks, action }: TaskListProps) {
  const sortedTasks = tasks === undefined
    ? undefined
    : [...tasks].sort((left, right) => new Date(left.realizationTime).getTime() - new Date(right.realizationTime).getTime());

  return (
    <section aria-labelledby="tasks-heading" className="px-4 pt-6 sm:px-8">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h2 id="tasks-heading" className="text-lg font-semibold">Tasks</h2>
        <div className="flex items-center gap-3">
          {tasks !== undefined && <span className="text-xs text-muted-foreground">{tasks.length}</span>}
          {action}
        </div>
      </div>
      <ItemGroup className="rounded-lg border border-border p-1">
        {sortedTasks === undefined ? (
          <p className="px-3 py-4 text-sm text-muted-foreground">Loading tasks...</p>
        ) : sortedTasks.length === 0 ? (
          <p className="px-3 py-4 text-sm text-muted-foreground">No tasks scheduled for this garden.</p>
        ) : sortedTasks.map((task) => {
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
              <ItemActions className="text-right text-xs text-muted-foreground">
                <span className={isOverdue ? "text-destructive" : undefined}>{isOverdue ? "Overdue" : "Upcoming"}</span>
                <span>{date}</span>
              </ItemActions>
            </Item>
          );
        })}
      </ItemGroup>
    </section>
  );
}

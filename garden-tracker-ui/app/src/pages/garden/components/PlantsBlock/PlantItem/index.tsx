import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item.tsx";
import { Dialog, DialogTrigger } from "@/components/ui/dialog.tsx";
import type { Garden, GardeningTask, Plant } from "@/lib/api/garden-api.ts";
import { PlantDetailsDialog } from "@/pages/garden/components/PlantsBlock/PlantItem/PlantDetailsDialog.tsx";
import { PlantIcon } from "@/pages/garden/components/PlantsBlock/PlantItem/PlantIcon.tsx";

type FlowerItemProps = {
  plant: Plant;
  tasks: GardeningTask[];
  garden: Garden;
  onDeleted: () => void;
  onTasksChanged: () => void;
};

export function Index({ plant, tasks, garden, onDeleted, onTasksChanged }: FlowerItemProps) {
  const overdueTasks = tasks.filter((task) => new Date(task.realizationTime) < new Date()).length;
  const upcomingTasks = tasks.length - overdueTasks;

  return (
    <Dialog>
      <DialogTrigger
        render={<Item variant="outline" className="min-h-24 cursor-pointer bg-white px-5 py-4 shadow-xs transition-shadow hover:shadow-sm" />}
      >
        <ItemMedia variant="icon" className="!self-center !translate-y-0">
          <PlantIcon name={plant.plantType} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{plant.plantType}</ItemTitle>
          <ItemDescription className="text-xs">
            {overdueTasks > 0
              ? `${overdueTasks} overdue ${overdueTasks === 1 ? "task" : "tasks"}`
              : upcomingTasks === 0
                ? "No scheduled tasks"
                : `${upcomingTasks} upcoming ${upcomingTasks === 1 ? "task" : "tasks"}`}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <span aria-hidden="true" className={`size-3 rounded-full ${overdueTasks > 0 ? "bg-destructive" : upcomingTasks > 0 ? "bg-yellow-500" : "bg-green-700"}`} />
        </ItemActions>
      </DialogTrigger>
      <PlantDetailsDialog plant={plant} tasks={tasks} garden={garden} onDeleted={onDeleted} onTasksChanged={onTasksChanged} />
    </Dialog>
  );
}

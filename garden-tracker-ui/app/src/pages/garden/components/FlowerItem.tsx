import { Flower2 } from "lucide-react";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import type { GardeningTask, Plant } from "@/lib/api/garden-api";
import { FlowerDetailsDialog } from "@/pages/garden/components/FlowerDetailsDialog";

type FlowerItemProps = {
  plant: Plant;
  tasks: GardeningTask[];
};

export function FlowerItem({ plant, tasks }: FlowerItemProps) {
  const overdueTasks = tasks.filter((task) => new Date(task.realizationTime) < new Date()).length;
  const upcomingTasks = tasks.length - overdueTasks;

  return (
    <Dialog>
      <DialogTrigger
        render={<Item variant="outline" className="min-h-24 cursor-pointer bg-white px-5 py-4 shadow-xs transition-shadow hover:shadow-sm" />}
      >
        <ItemMedia variant="icon" className="!self-center !translate-y-0">
          <Flower2 aria-hidden="true" className="size-7 text-foreground" />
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
      <FlowerDetailsDialog plant={plant} tasks={tasks} />
    </Dialog>
  );
}

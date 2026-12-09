import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { GardeningTask, Plant } from "@/lib/api/garden-api";

type FlowerDetailsDialogProps = {
  plant: Plant;
  tasks: GardeningTask[];
};

export function FlowerDetailsDialog({ plant, tasks }: FlowerDetailsDialogProps) {
  const [selectedDate, setSelectedDate] = useState<Date>();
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

  return (
    <DialogContent className="max-w-4xl gap-0 overflow-x-hidden p-0 sm:max-w-4xl">
      <DialogHeader className="p-5 pr-14 sm:p-6 sm:pr-14">
        <DialogTitle className="text-xl">{plant.plantType}</DialogTitle>
        <DialogDescription>{plant.plantType}</DialogDescription>
      </DialogHeader>

      <div className="grid gap-5 border-t border-border p-5 sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:gap-6">
        <section aria-labelledby="tasks-heading" className="overflow-hidden rounded-lg border border-border">
          <h2 id="tasks-heading" className="border-b border-border px-4 py-3 text-sm font-semibold">Tasks</h2>
          <ScrollArea className="h-48 sm:h-56">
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
                    <ItemActions><span aria-hidden="true" className={`size-2.5 rounded-full ${isOverdue ? "bg-destructive" : "bg-yellow-500"}`} /></ItemActions>
                  </Item>
                );
              })}
            </ItemGroup>
          </ScrollArea>
        </section>

        <section aria-labelledby="schedule-heading" className="overflow-hidden rounded-lg border border-border">
          <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
            <h2 id="schedule-heading" className="text-sm font-semibold">Schedule</h2>
            {selectedDate && <Button type="button" variant="ghost" size="xs" onClick={() => setSelectedDate(undefined)}>Show all</Button>}
          </div>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            modifiers={{ overdue: overdueDates, upcoming: upcomingDates }}
            modifiersClassNames={{
              overdue: "text-destructive after:absolute after:bottom-1 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-destructive",
              upcoming: "after:absolute after:bottom-1 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-amber-500",
            }}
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

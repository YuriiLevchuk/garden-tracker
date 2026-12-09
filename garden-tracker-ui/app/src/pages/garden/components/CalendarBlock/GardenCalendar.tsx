import { useState } from "react";
import { Calendar } from "@/components/ui/calendar.tsx";
import type { GardeningTask } from "@/lib/api/garden-api.ts";

type GardenCalendarProps = {
  tasks: GardeningTask[] | undefined;
};

export function GardenCalendar({ tasks }: GardenCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const overdueDates = tasks
    ?.filter((task) => new Date(task.realizationTime) < today)
    .map((task) => toCalendarDate(task.realizationTime)) ?? [];
  const upcomingDates = tasks
    ?.filter((task) => new Date(task.realizationTime) >= today)
    .map((task) => toCalendarDate(task.realizationTime)) ?? [];

  return (
    <div>
      <Calendar
        mode="single"
        selected={selectedDate}
        onSelect={setSelectedDate}
        modifiers={{ overdue: overdueDates, upcoming: upcomingDates }}
        modifiersClassNames={{
          overdue: "text-destructive after:absolute after:bottom-1 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-destructive",
          upcoming: "after:absolute after:bottom-1 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-amber-500",
        }}
        className="mx-auto p-0 [--cell-size:--spacing(10)]"
      />
      <div className="mt-4 flex justify-center gap-3 border-t pt-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><span aria-hidden="true" className="size-2 rounded-full bg-destructive" />Overdue</span>
        <span className="flex items-center gap-1"><span aria-hidden="true" className="size-2 rounded-full bg-amber-500" />Upcoming</span>
      </div>
    </div>
  );
}

function toCalendarDate(value: string) {
  const date = new Date(value);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

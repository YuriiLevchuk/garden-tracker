import { Calendar, CalendarDayButton } from "@/components/ui/calendar.tsx";
import type { GardeningTask } from "@/lib/api/garden-api.ts";

type GardenCalendarProps = {
  tasks: GardeningTask[] | undefined;
};

export function GardenCalendar({ tasks }: GardenCalendarProps) {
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
        fixedWeeks
        onDayClick={() => {}}
        modifiers={{ overdue: overdueDates, upcoming: upcomingDates }}
        components={{
          DayButton: ({ day, ...props }) => {
            const dayTasks = tasks?.filter((task) => isSameDay(toCalendarDate(task.realizationTime), day.date)) ?? [];
            const title = dayTasks.length === 0
              ? undefined
              : dayTasks.map((task) => `${task.gardeningTaskType} (${formatTime(task.realizationTime)})`).join("\n");

            return <CalendarDayButton day={day} {...props} title={title} />;
          },
        }}
        className="mx-auto p-0 [--cell-size:--spacing(9)]"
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

function isSameDay(first: Date, second: Date) {
  return first.getFullYear() === second.getFullYear()
    && first.getMonth() === second.getMonth()
    && first.getDate() === second.getDate();
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" }).format(new Date(value));
}

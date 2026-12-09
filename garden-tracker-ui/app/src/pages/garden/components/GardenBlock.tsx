import type { ReactNode } from "react";
import { GripVertical } from "lucide-react";
import { cn } from "cn";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type GardenBlockProps = {
  title: string;
  action?: ReactNode;
  dragHandle?: ReactNode;
  scrollable?: boolean;
  children: ReactNode;
};

export function GardenBlock({ title, action, dragHandle, scrollable = false, children }: GardenBlockProps) {
  return (
    <Card className="h-full">
      <CardHeader className="border-b">
        <CardTitle>{title}</CardTitle>
        <CardAction className="flex items-center gap-2">
          {dragHandle ?? (
            <span className="garden-block-drag-handle grid size-7 shrink-0 cursor-grab touch-none place-items-center rounded-md text-muted-foreground hover:bg-muted active:cursor-grabbing" aria-label={`Drag ${title} block`} role="img">
              <GripVertical aria-hidden="true" className="size-4" />
            </span>
          )}
          {action}
        </CardAction>
      </CardHeader>
      <CardContent className={cn(scrollable && "min-h-0 flex-1 overflow-y-auto")}>{children}</CardContent>
    </Card>
  );
}

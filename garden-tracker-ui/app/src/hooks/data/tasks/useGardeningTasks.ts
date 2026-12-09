import { useEffect, useState } from "react";
import { getGardeningTasks, type GardeningTask } from "@/lib/api/garden-api";

type TasksResult = {
  gardenId: number;
  tasks: GardeningTask[];
};

type TasksError = {
  gardenId: number;
  error: Error;
};

export function useGardeningTasks(gardenId: number | undefined) {
  const [result, setResult] = useState<TasksResult | null>(null);
  const [resultError, setResultError] = useState<TasksError | null>(null);

  useEffect(() => {
    if (gardenId === undefined) return;
    let active = true;

    getGardeningTasks(gardenId)
      .then((tasks) => {
        if (!active) return;
        setResult({ gardenId, tasks });
        setResultError(null);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        setResultError({
          gardenId,
          error: cause instanceof Error ? cause : new Error("Unable to load tasks."),
        });
      });

    return () => {
      active = false;
    };
  }, [gardenId]);

  return {
    tasks: result !== null && result.gardenId === gardenId ? result.tasks : undefined,
    error: resultError !== null && resultError.gardenId === gardenId ? resultError.error : null,
  };
}

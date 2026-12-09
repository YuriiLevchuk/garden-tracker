import { useEffect, useState } from "react";
import { getGardeningTaskTypes, type GardeningTaskType } from "@/lib/api/garden-api";

export function useGardeningTaskTypes(enabled: boolean) {
  const [taskTypes, setTaskTypes] = useState<GardeningTaskType[] | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [reloadVersion, setReloadVersion] = useState(0);

  useEffect(() => {
    if (!enabled || taskTypes !== null) return;
    let active = true;

    getGardeningTaskTypes()
      .then((nextTaskTypes) => {
        if (!active) return;
        setTaskTypes(nextTaskTypes);
        setError(null);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        setError(cause instanceof Error ? cause : new Error("Unable to load task types."));
      });

    return () => {
      active = false;
    };
  }, [enabled, reloadVersion, taskTypes]);

  return {
    taskTypes,
    error,
    reload: () => {
      setTaskTypes(null);
      setReloadVersion((version) => version + 1);
    },
  };
}

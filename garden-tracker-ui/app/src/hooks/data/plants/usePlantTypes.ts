import { useEffect, useState } from "react";
import { getPlantTypes, type PlantType } from "@/lib/api/garden-api.ts";

export function usePlantTypes(enabled: boolean) {
  const [plantTypes, setPlantTypes] = useState<PlantType[] | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [reloadVersion, setReloadVersion] = useState(0);

  useEffect(() => {
    if (!enabled || plantTypes !== null) return;
    let active = true;

    getPlantTypes()
      .then((nextPlantTypes) => {
        if (!active) return;
        setPlantTypes(nextPlantTypes);
        setError(null);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        setError(cause instanceof Error ? cause : new Error("Unable to load plant types."));
      });

    return () => {
      active = false;
    };
  }, [enabled, plantTypes, reloadVersion]);

  return {
    plantTypes,
    error,
    reload: () => {
      setPlantTypes(null);
      setReloadVersion((version) => version + 1);
    },
  };
}

import { useEffect, useState } from "react";
import { getPlants, type Plant } from "@/lib/api/garden-api.ts";

type PlantsResult = {
  gardenId: number;
  plants: Plant[];
};

type PlantsError = {
  gardenId: number;
  error: Error;
};

export function usePlants(gardenId: number | undefined) {
  const [result, setResult] = useState<PlantsResult | null>(null);
  const [resultError, setResultError] = useState<PlantsError | null>(null);
  const [reloadVersion, setReloadVersion] = useState(0);

  useEffect(() => {
    if (gardenId === undefined) return;
    let active = true;

    getPlants(gardenId)
      .then((plants) => {
        if (!active) return;
        setResult({ gardenId, plants });
        setResultError(null);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        setResultError({
          gardenId,
          error: cause instanceof Error ? cause : new Error("Unable to load plants."),
        });
      });

    return () => {
      active = false;
    };
  }, [gardenId, reloadVersion]);

  return {
    plants: result !== null && result.gardenId === gardenId ? result.plants : undefined,
    error: resultError !== null && resultError.gardenId === gardenId ? resultError.error : null,
    reload: () => setReloadVersion((version) => version + 1),
  };
}

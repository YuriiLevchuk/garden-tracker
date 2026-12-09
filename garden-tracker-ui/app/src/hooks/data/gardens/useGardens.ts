import { useEffect, useState } from "react";
import { getGardens, type Garden } from "@/lib/api/garden-api.ts";

export function useGardens() {
  const [gardens, setGardens] = useState<Garden[] | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [reloadVersion, setReloadVersion] = useState(0);

  useEffect(() => {
    let active = true;

    getGardens()
      .then((nextGardens) => {
        if (!active) return;
        setGardens(nextGardens);
        setError(null);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        setError(cause instanceof Error ? cause : new Error("Unable to load gardens."));
      });

    return () => {
      active = false;
    };
  }, [reloadVersion]);

  return {
    gardens,
    error,
    reload: () => setReloadVersion((version) => version + 1),
  };
}

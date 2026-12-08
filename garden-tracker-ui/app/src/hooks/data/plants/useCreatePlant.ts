import { useState } from "react";
import { createPlant, type CreatePlantInput } from "@/lib/api/garden-api.ts";

export function useCreatePlant() {
  const [error, setError] = useState<Error | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(input: CreatePlantInput): Promise<boolean> {
    setError(null);
    setPending(true);
    try {
      await createPlant(input);
      return true;
    } catch (cause) {
      const nextError = cause instanceof Error ? cause : new Error("Unable to add plant.");
      setError(nextError);
      return false;
    } finally {
      setPending(false);
    }
  }

  function reset() {
    setError(null);
  }

  return { submit, pending, error, reset };
}

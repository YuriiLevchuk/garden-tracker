import { useState } from "react";
import { createPlant, type CreatePlantInput } from "@/lib/api/garden-api.ts";

export function useCreatePlant() {
  const [pending, setPending] = useState(false);

  async function submit(input: CreatePlantInput): Promise<{ created: true } | { created: false; error: Error }> {
    setPending(true);
    try {
      await createPlant(input);
      return { created: true };
    } catch (cause) {
      return {
        created: false,
        error: cause instanceof Error ? cause : new Error("Unable to add plant."),
      };
    } finally {
      setPending(false);
    }
  }

  return { submit, pending };
}

import { useState } from "react";
import { deletePlant } from "@/lib/api/garden-api";

export function useDeletePlant() {
  const [pending, setPending] = useState(false);

  async function remove(id: number): Promise<{ deleted: true } | { deleted: false; error: Error }> {
    setPending(true);
    try {
      await deletePlant(id);
      return { deleted: true };
    } catch (cause) {
      return {
        deleted: false,
        error: cause instanceof Error ? cause : new Error("Unable to delete plant."),
      };
    } finally {
      setPending(false);
    }
  }

  return { remove, pending };
}

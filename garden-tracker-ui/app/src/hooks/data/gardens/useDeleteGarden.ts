import { useState } from "react";
import { deleteGarden } from "@/lib/api/garden-api.ts";

export function useDeleteGarden() {
  const [pending, setPending] = useState(false);

  async function remove(id: number): Promise<{ deleted: true } | { deleted: false; error: Error }> {
    setPending(true);
    try {
      await deleteGarden(id);
      return { deleted: true };
    } catch (cause) {
      return {
        deleted: false,
        error: cause instanceof Error ? cause : new Error("Unable to delete garden."),
      };
    } finally {
      setPending(false);
    }
  }

  return { remove, pending };
}

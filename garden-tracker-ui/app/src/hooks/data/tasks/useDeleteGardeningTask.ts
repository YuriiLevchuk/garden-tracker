import { useState } from "react";
import { deleteGardeningTask } from "@/lib/api/garden-api";

export function useDeleteGardeningTask() {
  const [pending, setPending] = useState(false);

  async function remove(id: string): Promise<{ deleted: true } | { deleted: false; error: Error }> {
    setPending(true);
    try {
      await deleteGardeningTask(id);
      return { deleted: true };
    } catch (cause) {
      return {
        deleted: false,
        error: cause instanceof Error ? cause : new Error("Unable to delete task."),
      };
    } finally {
      setPending(false);
    }
  }

  return { remove, pending };
}

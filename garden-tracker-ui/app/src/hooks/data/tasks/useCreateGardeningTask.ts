import { useState } from "react";
import { createGardeningTask, type CreateGardeningTaskInput } from "@/lib/api/garden-api";

export function useCreateGardeningTask() {
  const [pending, setPending] = useState(false);

  async function submit(input: CreateGardeningTaskInput): Promise<{ created: true } | { created: false; error: Error }> {
    setPending(true);
    try {
      await createGardeningTask(input);
      return { created: true };
    } catch (cause) {
      return {
        created: false,
        error: cause instanceof Error ? cause : new Error("Unable to add task."),
      };
    } finally {
      setPending(false);
    }
  }

  return { submit, pending };
}

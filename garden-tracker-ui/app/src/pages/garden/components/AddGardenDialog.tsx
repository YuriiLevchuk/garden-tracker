import { useState, type ReactElement, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createGarden } from "@/lib/api/garden-api";

type AddGardenDialogProps = {
  trigger: ReactElement;
  onCreated: (gardenId: number) => void;
};

export function AddGardenDialog({ trigger, onCreated }: AddGardenDialogProps) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError(null);
    setPending(true);
    try {
      const gardenId = await createGarden(String(form.get("name")).trim());
      setOpen(false);
      onCreated(gardenId);
    } catch (cause) {
      setError((cause as Error).message);
    } finally {
      setPending(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { setOpen(next); setError(null); }}>
      <DialogTrigger render={trigger} />
      <DialogContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Add garden</DialogTitle>
            <DialogDescription>Give your new garden a name.</DialogDescription>
          </DialogHeader>

          <div>
            <Label htmlFor="garden-name" className="text-xs">Name</Label>
            <Input id="garden-name" name="name" placeholder="e.g. Backyard" maxLength={20} required autoFocus className="mt-1.5" />
            {error && <p role="alert" className="mt-2 text-xs text-destructive">{error}</p>}
          </div>

          <DialogFooter>
            <Button type="submit" disabled={pending} className="bg-green-700 text-white hover:bg-green-800">
              Add garden
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

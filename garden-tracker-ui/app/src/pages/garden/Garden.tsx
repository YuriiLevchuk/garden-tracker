import { useState } from "react";
import { Plus, Trash2, UserRound } from "lucide-react";
import { Link, useOutletContext, useSearchParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { logout } from "@/lib/api/auth-api";
import type { User } from "@/lib/api/shared/types";
import { useGardens } from "@/hooks/data/gardens/useGardens.ts";
import { usePlants } from "@/hooks/data/plants/usePlants.ts";
import { useGardeningTasks } from "@/hooks/data/tasks/useGardeningTasks";
import { Index } from "@/pages/garden/components/PlantsBlock/PlantItem";
import { AddGardenDialog } from "@/pages/garden/components/AddGardenDialog";
import { AddPlantButton } from "@/pages/garden/components/PlantsBlock/AddPlant";
import { AddTaskDialog } from "@/pages/garden/components/TasksBlock/AddTask";
import { GardenBlock } from "@/pages/garden/components/GardenBlock";
import { GardenCalendar } from "@/pages/garden/components/CalendarBlock/GardenCalendar.tsx";
import { TaskList } from "@/pages/garden/components/TaskList";
import { message } from "@/components/ui/toast";
import { useDeleteGarden } from "@/hooks/data/gardens/useDeleteGarden.ts";
import type { Garden } from "@/lib/api/garden-api";

export function GardenPage() {
  const user = useOutletContext<User>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [gardenToDelete, setGardenToDelete] = useState<Garden | null>(null);
  const { gardens, error: gardensError, reload: reloadGardens } = useGardens();
  const { remove: removeGarden, pending: gardenDeletePending } = useDeleteGarden();

  // The selected garden is kept in the URL (?garden=id), so a refresh keeps it. The first garden is the default.
  const selectedGarden = gardens?.find((garden) => garden.id === Number(searchParams.get("garden"))) ?? gardens?.[0];
  const selectedGardenId = selectedGarden?.id;
  const { plants, error: plantsError, reload: reloadPlants } = usePlants(selectedGardenId);
  const { tasks, error: tasksError, reload: reloadTasks } = useGardeningTasks(selectedGardenId);

  function selectGarden(gardenId: number) {
    setSearchParams({ garden: String(gardenId) });
  }

  function handleGardenCreated(gardenId: number) {
    selectGarden(gardenId);
    reloadGardens();
  }

  function handlePlantDeleted() {
    reloadPlants();
    reloadTasks();
  }

  async function handleGardenDelete() {
    if (!gardenToDelete) return;

    const result = await removeGarden(gardenToDelete.id);
    if (!result.deleted) {
      message.error("Could not delete garden", result.error.message);
      return;
    }

    const remainingGardens = gardens?.filter((garden) => garden.id !== gardenToDelete.id) ?? [];
    if (selectedGardenId === gardenToDelete.id) {
      const nextGarden = remainingGardens[0];
      setSearchParams(nextGarden ? { garden: String(nextGarden.id) } : {});
    }

    setGardenToDelete(null);
    reloadGardens();
    message.info("Garden deleted", `${gardenToDelete.name} and its plants and tasks were deleted.`);
  }

  const addGardenButton = (
    <Button className="bg-green-700 text-white hover:bg-green-800">
      <Plus aria-hidden="true" />
      Add garden
    </Button>
  );

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-6">
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="grid size-8 place-items-center rounded-md bg-neutral-900 text-white">
              <UserRound aria-hidden="true" className="size-4" />
            </span>
            <span>
              <span className="block">{user.email}</span>
              <Button variant="link" size="xs" render={<Link to="/" onClick={logout} />} className="h-auto p-0 text-xs text-muted-foreground">
                Log out
              </Button>
            </span>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Gardens</SidebarGroupLabel>
            <AddGardenDialog
              onCreated={handleGardenCreated}
              trigger={<SidebarGroupAction title="Add garden"><Plus /><span className="sr-only">Add garden</span></SidebarGroupAction>}
            />
            <SidebarGroupContent>
              <SidebarMenu>
                {gardens?.map((garden) => (
                  <SidebarMenuItem key={garden.id}>
                    <SidebarMenuButton
                      isActive={garden.id === selectedGardenId}
                      onClick={() => selectGarden(garden.id)}
                      className="data-active:bg-transparent data-active:font-semibold"
                    >
                      <span>{garden.name}</span>
                    </SidebarMenuButton>
                    <SidebarMenuAction
                      showOnHover
                      aria-label={`Delete ${garden.name}`}
                      title={`Delete ${garden.name}`}
                      onClick={() => setGardenToDelete(garden)}
                    >
                      <Trash2 aria-hidden="true" />
                    </SidebarMenuAction>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      <SidebarInset className="bg-white">
        <Navbar dashboard />

        {(gardensError || plantsError || tasksError) && <p role="alert" className="mx-4 mt-4 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive sm:mx-8">{gardensError?.message ?? plantsError?.message ?? tasksError?.message}</p>}

        {gardens?.length === 0 && (
          <section className="flex flex-col items-center gap-4 px-4 py-24 text-center">
            <h1 className="text-2xl font-bold">You don&apos;t have any gardens yet</h1>
            <p className="text-sm text-muted-foreground">Create your first garden to start adding plants.</p>
            <AddGardenDialog onCreated={handleGardenCreated} trigger={addGardenButton} />
          </section>
        )}

        {selectedGarden && (
          <>
            <>
              <h1 className="px-4 pt-6 text-2xl font-bold sm:px-8">{selectedGarden.name}</h1>
            </>
            <div className="grid gap-6 p-4 sm:p-8 lg:h-[calc(100dvh-10rem)] lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:grid-rows-2">
              <GardenBlock title="Calendar" className="lg:col-start-1 lg:row-span-2 lg:h-full">
                <GardenCalendar tasks={tasks} />
              </GardenBlock>
              <GardenBlock
                title="Tasks"
                scrollable
                className="min-h-0 lg:col-start-2 lg:row-start-1 lg:h-full"
                action={
                  <>
                    {tasks !== undefined && <span className="text-xs text-muted-foreground">{tasks.length}</span>}
                    <AddTaskDialog garden={selectedGarden} plants={plants} onCreated={reloadTasks} />
                  </>
                }
              >
                <TaskList tasks={tasks} onDeleted={reloadTasks} />
              </GardenBlock>
              <GardenBlock title="Plants" scrollable className="min-h-0 lg:col-start-2 lg:row-start-2 lg:h-full">
                {plants?.length === 0 && (
                  <p className="text-sm text-muted-foreground">No plants in this garden yet. Use the + button to add one.</p>
                )}
                <section aria-label="Plants" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {plants?.map((plant) => (
                    <Index
                      key={plant.id}
                      plant={plant}
                      tasks={tasks?.filter((task) => task.plants.some((taskPlant) => taskPlant.id === plant.id)) ?? []}
                      garden={selectedGarden}
                      onDeleted={handlePlantDeleted}
                      onTasksChanged={reloadTasks}
                    />
                  ))}
                </section>
              </GardenBlock>
            </div>
          </>
        )}
      </SidebarInset>

      {selectedGarden && (
        <AddPlantButton garden={selectedGarden} onCreated={reloadPlants} />
      )}

      <Dialog open={gardenToDelete !== null} onOpenChange={(open) => !open && setGardenToDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {gardenToDelete?.name}?</DialogTitle>
            <DialogDescription>This permanently deletes the garden, its plants, and all of its tasks.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" disabled={gardenDeletePending} onClick={() => setGardenToDelete(null)}>Cancel</Button>
            <Button type="button" variant="destructive" disabled={gardenDeletePending} onClick={handleGardenDelete}>Delete garden</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
}

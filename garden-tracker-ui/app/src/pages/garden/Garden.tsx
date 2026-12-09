import { useState } from "react";
import { Plus, UserRound } from "lucide-react";
import { Link, useOutletContext, useSearchParams } from "react-router-dom";
import { Responsive, useContainerWidth, type ResponsiveLayouts } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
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
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { logout } from "@/lib/api/auth-api";
import type { User } from "@/lib/api/shared/types";
import { useGardens } from "@/hooks/data/useGardens.ts";
import { usePlants } from "@/hooks/data/plants/usePlants.ts";
import { useGardeningTasks } from "@/hooks/data/tasks/useGardeningTasks";
import { Index } from "@/pages/garden/components/PlantsBlock/PlantItem";
import { AddGardenDialog } from "@/pages/garden/components/AddGardenDialog";
import { AddPlantButton } from "@/pages/garden/components/PlantsBlock/AddPlant";
import { AddTaskDialog } from "@/pages/garden/components/TasksBlock/AddTask";
import { GardenBlock } from "@/pages/garden/components/GardenBlock";
import { GardenCalendar } from "@/pages/garden/components/CalendarBlock/GardenCalendar.tsx";
import { TaskList } from "@/pages/garden/components/TaskList";

const gardenLayouts = {
  lg: [
    { i: "tasks", x: 0, y: 0, w: 6, h: 3 },
    { i: "calendar", x: 6, y: 0, w: 6, h: 11, minH: 11, maxH: 11, isResizable: false },
    { i: "plants", x: 0, y: 11, w: 12, h: 8 },
  ],
  md: [
    { i: "tasks", x: 0, y: 0, w: 5, h: 3 },
    { i: "calendar", x: 5, y: 0, w: 5, h: 11, minH: 11, maxH: 11, isResizable: false },
    { i: "plants", x: 0, y: 11, w: 10, h: 8 },
  ],
  sm: [
    { i: "tasks", x: 0, y: 0, w: 6, h: 3 },
    { i: "calendar", x: 0, y: 4, w: 6, h: 11, minH: 11, maxH: 11, isResizable: false },
    { i: "plants", x: 0, y: 15, w: 6, h: 8 },
  ],
  xs: [
    { i: "tasks", x: 0, y: 0, w: 4, h: 3 },
    { i: "calendar", x: 0, y: 4, w: 4, h: 11, minH: 11, maxH: 11, isResizable: false },
    { i: "plants", x: 0, y: 15, w: 4, h: 8 },
  ],
};

export function GardenPage() {
  const user = useOutletContext<User>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { width, containerRef, mounted } = useContainerWidth();
  const [layouts, setLayouts] = useState<ResponsiveLayouts>(gardenLayouts);
  const { gardens, error: gardensError, reload: reloadGardens } = useGardens();

  // The selected garden is kept in the URL (?garden=id), so a refresh keeps it. The first garden is the default.
  const selectedGarden = gardens?.find((garden) => garden.id === Number(searchParams.get("garden"))) ?? gardens?.[0];
  const selectedGardenId = selectedGarden?.id;
  const { plants, error: plantsError, reload: reloadPlants } = usePlants(selectedGardenId);
  const { tasks, error: tasksError, reload: reloadTasks } = useGardeningTasks(selectedGardenId);
  const taskHeight = Math.max(3, (tasks?.length ?? 0) * 2 + 2);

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
            <div ref={containerRef} className="p-4 sm:p-8">
              {mounted && (
                <Responsive
                  width={width}
                  layouts={updateBlockHeight(layouts, "tasks", taskHeight)}
                  breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 0 }}
                  cols={{ lg: 12, md: 10, sm: 6, xs: 4 }}
                  maxRows={24}
                  rowHeight={20}
                  margin={[16, 16]}
                  containerPadding={[0, 0]}
                  dragConfig={{ handle: ".garden-block-drag-handle", bounded: true }}
                  resizeConfig={{ enabled: true, handles: ["se"] }}
                  onLayoutChange={(_, nextLayouts) => setLayouts(nextLayouts)}
                >
                  <div key="tasks">
                    <GardenBlock
                      title="Tasks"
                      scrollable
                      action={
                        <>
                          {tasks !== undefined && <span className="text-xs text-muted-foreground">{tasks.length}</span>}
                          <AddTaskDialog garden={selectedGarden} plants={plants} onCreated={reloadTasks} />
                        </>
                      }
                    >
                      <TaskList tasks={tasks} onDeleted={reloadTasks} />
                    </GardenBlock>
                  </div>
                  <div key="calendar">
                    <GardenBlock title="Calendar">
                      <GardenCalendar tasks={tasks} />
                    </GardenBlock>
                  </div>
                  <div key="plants">
                    <GardenBlock title="Plants" scrollable>
                      {plants?.length === 0 && (
                        <p className="text-sm text-muted-foreground">No plants in this garden yet. Use the + button to add one.</p>
                      )}
                      <section aria-label="Plants" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {plants?.map((plant) => (
                          <Index
                            key={plant.id}
                            plant={plant}
                            tasks={tasks?.filter((task) => task.plants.some((taskPlant) => taskPlant.id === plant.id)) ?? []}
                            onDeleted={handlePlantDeleted}
                          />
                        ))}
                      </section>
                    </GardenBlock>
                  </div>
                </Responsive>
              )}
            </div>
          </>
        )}
      </SidebarInset>

      {selectedGarden && (
        <AddPlantButton garden={selectedGarden} onCreated={reloadPlants} />
      )}
    </SidebarProvider>
  );
}

function updateBlockHeight(layouts: ResponsiveLayouts, blockId: string, height: number): ResponsiveLayouts {
  return Object.fromEntries(
    Object.entries(layouts).map(([breakpoint, layout]) => [
      breakpoint,
      layout?.map((item) => item.i === blockId ? { ...item, h: height } : item),
    ]),
  );
}

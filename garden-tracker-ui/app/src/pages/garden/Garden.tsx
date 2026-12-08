import { useCallback, useEffect, useState } from "react";
import { Plus, UserRound } from "lucide-react";
import { Link, useOutletContext, useSearchParams } from "react-router-dom";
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
import { getGardens, getPlants, type Garden, type Plant } from "@/lib/api/garden-api";
import type { User } from "@/lib/api/shared/types";
import { FlowerItem } from "@/pages/garden/components/FlowerItem";
import { AddGardenDialog } from "@/pages/garden/components/AddGardenDialog";
import { AddPlantButton } from "@/pages/garden/components/AddPlantButton";

export function GardenPage() {
  const user = useOutletContext<User>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [gardens, setGardens] = useState<Garden[] | null>(null);
  const [plants, setPlants] = useState<{ gardenId: number; list: Plant[] } | null>(null);
  const [plantsVersion, setPlantsVersion] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // The selected garden is kept in the URL (?garden=id), so a refresh keeps it. The first garden is the default.
  const selectedGarden = gardens?.find((garden) => garden.id === Number(searchParams.get("garden"))) ?? gardens?.[0];
  const selectedGardenId = selectedGarden?.id;

  const loadGardens = useCallback(
    () => getGardens().then(setGardens).catch((cause: Error) => setError(cause.message)),
    [],
  );

  useEffect(() => {
    loadGardens();
  }, [loadGardens]);

  useEffect(() => {
    if (selectedGardenId === undefined) return;
    let ignore = false;
    getPlants(selectedGardenId)
      .then((list) => { if (!ignore) setPlants({ gardenId: selectedGardenId, list }); })
      .catch((cause: Error) => setError(cause.message));
    return () => { ignore = true; };
  }, [selectedGardenId, plantsVersion]);

  // Plants of a previously selected garden are not shown while the new list loads.
  const visiblePlants = plants?.gardenId === selectedGardenId ? plants?.list : undefined;

  function selectGarden(gardenId: number) {
    setSearchParams({ garden: String(gardenId) });
  }

  async function handleGardenCreated(gardenId: number) {
    await loadGardens();
    selectGarden(gardenId);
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

        {error && <p role="alert" className="mx-4 mt-4 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive sm:mx-8">{error}</p>}

        {gardens?.length === 0 && (
          <section className="flex flex-col items-center gap-4 px-4 py-24 text-center">
            <h1 className="text-2xl font-bold">You don&apos;t have any gardens yet</h1>
            <p className="text-sm text-muted-foreground">Create your first garden to start adding plants.</p>
            <AddGardenDialog onCreated={handleGardenCreated} trigger={addGardenButton} />
          </section>
        )}

        {selectedGarden && (
          <>
            <h1 className="px-4 pt-6 text-2xl font-bold sm:px-8">{selectedGarden.name}</h1>
            {visiblePlants?.length === 0 && (
              <p className="px-4 pt-4 text-sm text-muted-foreground sm:px-8">No plants in this garden yet. Use the + button to add one.</p>
            )}
            <section aria-label="Plants" className="grid gap-4 p-4 sm:grid-cols-2 sm:p-8 xl:grid-cols-3">
              {visiblePlants?.map((plant) => (
                <FlowerItem key={plant.id} plant={plant} tasks={[]} />
              ))}
            </section>
          </>
        )}
      </SidebarInset>

      {selectedGarden && (
        <AddPlantButton garden={selectedGarden} onCreated={() => setPlantsVersion((version) => version + 1)} />
      )}
    </SidebarProvider>
  );
}

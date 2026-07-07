//

/*

path: "components/team/TeamPage.tsx",
    displayOrder: 2,
    role: "Conteneur principal et orchestrateur (comme WorkspacePage)",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer TeamHeader, CrudToolbar, CrudTable, TeamDialog, TeamDeleteDialog",
      "Gérer les états locaux des dialogues : { mode: 'create'|'edit', open: boolean, target: Team|null }",
      "Construire les colonnes via TeamColumns et les passer à CrudTable",
      "Fournir rowKey='id', onReorder, onMoveUp et onMoveDown à CrudTable :",
      "  - onReorder(newData) appelle store.reorderTeams(newOrder) puis store.commitReorder() (déclenché par le DnD)",
      "  - onMoveUp(row) / onMoveDown(row) recalculent un tableau réordonné localement (swap avec le voisin) puis appellent la MÊME logique que onReorder — flèches et DnD doivent converger vers un seul chemin de persistance",
      "Fournir search/view state à CrudToolbar (état local)",
    ],
    fonctionnement:
      "Composant client. Reçoit initialTeams et workspaceId en props. Utilise useTeamStore.",
    useby: ["app/workspaces/[workspaceId]/teams/page.tsx"],
    props: ["initialTeams: Team[]", "workspaceId: string"],
    imports: [
      "useTeamStore",
      "TeamHeader",
      "CrudToolbar (existant)",
      "CrudTable (existant)",
      "TeamColumns",
      "TeamDialog",
      "TeamDeleteDialog",
      "useState",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "IMPORTANT : sans le branchement onMoveUp/onMoveDown ici, les flèches de CrudActions resteront visuellement présentes mais inertes.",
    type: "component",

*/
// components/team/TeamPage.tsx

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTeamStore } from "@/stores/teamStore";
import { getTeamColumns } from "@/components/team/TeamColumns";
import { CrudToolbar } from "@/components/crud/CrudToolbar";
import { CrudTable } from "@/components/crud/CrudTable";
import TeamHeader from "@/components/team/TeamHeader";
import TeamDialog from "@/components/team/TeamDialog";
import TeamDeleteDialog from "@/components/team/TeamDeleteDialog";
import { reorderTeamsAction } from "@/actions/team/reorderTeams";
import type { Team } from "@/features/team/team.types";
import type { ViewType } from "@/components/crud/ViewSelector";

interface TeamPageProps {
  initialTeams: Team[];
  workspaceId: string;
  workspaceName?: string;
}

export default function TeamPage({
  initialTeams,
  workspaceId,
  workspaceName,
}: TeamPageProps) {
  const router = useRouter();
  const {
    teams,
    setInitialData,
    applyReorder,
    rollbackReorder,
    moveUp,
    moveDown,
  } = useTeamStore();

  const [searchValue, setSearchValue] = useState("");
  const [view, setView] = useState<ViewType>("table");
  const [isLoading, setIsLoading] = useState(false);
  const [dialogState, setDialogState] = useState<{
    mode: "create" | "edit";
    open: boolean;
    team?: Team | null;
  }>({ mode: "create", open: false, team: null });
  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    team: Team | null;
  }>({ open: false, team: null });

  useEffect(() => {
    setInitialData(initialTeams);
  }, [initialTeams, setInitialData]);

  const handleRefresh = () => {
    router.refresh();
  };

  const handleCreate = () => {
    setDialogState({ mode: "create", open: true, team: null });
  };

  const handleEdit = (team: Team) => {
    setDialogState({ mode: "edit", open: true, team });
  };

  const handleDelete = (team: Team) => {
    setDeleteDialogState({ open: true, team });
  };

  // Persistance du réordre (DnD)
  const handleReorder = async (newData: Team[]) => {
    applyReorder(newData);
    setIsLoading(true);
    try {
      const result = await reorderTeamsAction(
        workspaceId,
        newData.map((t) => t.id),
      );
      if (!result.success) throw new Error(result.error);
    } catch (error) {
      rollbackReorder();
      console.error("Erreur lors de la persistance du réordre:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Mouvement par flèches
  const handleMoveUp = async (team: Team) => {
    const newOrder = moveUp(team.id);
    if (!newOrder) return;
    setIsLoading(true);
    try {
      const result = await reorderTeamsAction(
        workspaceId,
        newOrder.map((t) => t.id),
      );
      if (!result.success) throw new Error(result.error);
    } catch (error) {
      rollbackReorder();
      console.error("Erreur moveUp:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMoveDown = async (team: Team) => {
    const newOrder = moveDown(team.id);
    if (!newOrder) return;
    setIsLoading(true);
    try {
      const result = await reorderTeamsAction(
        workspaceId,
        newOrder.map((t) => t.id),
      );
      if (!result.success) throw new Error(result.error);
    } catch (error) {
      rollbackReorder();
      console.error("Erreur moveDown:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredTeams = teams.filter((team) =>
    team.name.toLowerCase().includes(searchValue.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <TeamHeader count={teams.length} workspaceName={workspaceName} />

      <CrudToolbar
        searchValue={searchValue}
        onSearch={setSearchValue}
        onCreate={handleCreate}
        view={view}
        onViewChange={setView}
        onRefresh={handleRefresh}
      />

      <CrudTable
        data={filteredTeams}
        columns={getTeamColumns(workspaceId)} // ✅ passez workspaceId
        loading={isLoading}
        rowKey="id"
        onEdit={handleEdit}
        onDelete={handleDelete}
        onReorder={handleReorder}
        onMoveUp={handleMoveUp}
        onMoveDown={handleMoveDown}
      />

      <TeamDialog
        mode={dialogState.mode}
        open={dialogState.open}
        onOpenChange={(open) => setDialogState((prev) => ({ ...prev, open }))}
        team={dialogState.team}
        workspaceId={workspaceId}
        teams={teams}
        onSuccess={handleRefresh}
      />

      <TeamDeleteDialog
        open={deleteDialogState.open}
        onOpenChange={(open) =>
          setDeleteDialogState((prev) => ({ ...prev, open }))
        }
        team={deleteDialogState.team}
        workspaceId={workspaceId}
        onSuccess={handleRefresh}
      />
    </div>
  );
}

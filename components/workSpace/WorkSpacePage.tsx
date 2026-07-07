//@/components/workSpace/WorkSpacePage.tsx
/*path: "components/workSpace/WorkSpacePage.tsx",
    displayOrder: 2,
    role: "Conteneur principal et orchestrateur de la page Workspace",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer WorkspaceHeader, CrudToolbar, CrudTable, WorkspaceDialog, WorkspaceDeleteDialog",
      "Gérer les états locaux des dialogues : { mode: 'create'|'edit', open: boolean, target: Workspace|null }",
      "Construire les colonnes via WorkspaceColumns et les passer à CrudTable",
      "Fournir rowKey='id' et onReorder à CrudTable : onReorder appelle store.reorderWorkspaces(newOrder) (optimistic update) puis store.commitReorder() ; en cas d'échec, le store gère lui-même le rollback",
      "Fournir search/view state à CrudToolbar (état local ou store, à toi de choisir — recommandation : local)",
    ],
    fonctionnement:
      "Composant client. Reçoit initialWorkspaces en props. Utilise useWorkspaceStore pour lire/écrire la liste. N'importe PLUS WorkspaceToolbar, WorkspaceTable ni WorkspaceCreateDialog (supprimés) : utilise CrudToolbar et CrudTable directement (avec rowKey + onReorder pour activer le DnD intégré), et WorkspaceDialog en mode create/edit.",
    useby: ["app/workspaces/page.tsx"],
    props: ["initialWorkspaces: Workspace[]"],
    imports: [
      "useWorkspaceStore",
      "WorkspaceHeader", 
      "CrudToolbar",
      "CrudTable",
      "WorkspaceColumns",
      "WorkspaceDialog",
      "WorkspaceDeleteDialog",
      "useState",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "a_modifier",
    note: "Retirer les imports de WorkspaceToolbar / WorkspaceTable / WorkspaceCreateDialog s'ils existent encore dans le code actuel. onReorder passé à CrudTable doit déclencher reorderWorkspaces + commitReorder du store, pas appeler directement l'action serveur.",
    type: "component",
     */
// components/workSpace/WorkspacePage.tsx

"use client";

import { useState, useEffect } from "react";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { WorkspaceHeader } from "@/components/workSpace/WorkspaceHeader";
import { CrudToolbar } from "@/components/crud/CrudToolbar";
import { CrudTable } from "@/components/crud/CrudTable";
import { getWorkspaceColumns } from "@/components/workSpace/WorkspaceColumns";
import { WorkspaceDialog } from "@/components/workSpace/WorkspaceDialog";
import { WorkspaceDeleteDialog } from "@/components/workSpace/WorkspaceDeleteDialog";
import type { Workspace } from "@/features/workspace/workspace.types";
import type { ViewType } from "@/components/crud/ViewSelector";

interface WorkspacePageProps {
  initialWorkspaces: Workspace[];
}

export default function WorkspacePage({
  initialWorkspaces,
}: WorkspacePageProps) {
  const {
    workspaces,
    setInitialData,
    refresh,
    reorderWorkspaces,
    commitReorder,
  } = useWorkspaceStore();

  // Hydrater le store avec les données SSR
  useEffect(() => {
    setInitialData(initialWorkspaces);
  }, [initialWorkspaces, setInitialData]);

  // États locaux pour la recherche et la vue
  const [searchValue, setSearchValue] = useState("");
  const [view, setView] = useState<ViewType>("table");

  // États locaux pour les dialogues
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedWorkspace, setSelectedWorkspace] = useState<Workspace | null>(
    null,
  );

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [workspaceToDelete, setWorkspaceToDelete] = useState<Workspace | null>(
    null,
  );

  // Filtrage des données selon la recherche
  const filteredWorkspaces = workspaces.filter(
    (w) =>
      w.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      w.slug.toLowerCase().includes(searchValue.toLowerCase()),
  );

  // Handlers pour les dialogues
  const handleCreate = () => {
    setDialogMode("create");
    setSelectedWorkspace(null);
    setDialogOpen(true);
  };

  const handleEdit = (workspace: Workspace) => {
    setDialogMode("edit");
    setSelectedWorkspace(workspace);
    setDialogOpen(true);
  };

  const handleDelete = (workspace: Workspace) => {
    setWorkspaceToDelete(workspace);
    setDeleteDialogOpen(true);
  };

  const handleDialogSuccess = () => {
    refresh(); // recharge depuis le serveur
  };

  const handleDeleteSuccess = () => {
    refresh();
  };

  // Handler pour la réorganisation (drag & drop)
  const handleReorder = (newData: Workspace[]) => {
    // Mise à jour optimiste dans le store
    reorderWorkspaces(newData);
    // Persister l'ordre via la server action
    commitReorder().catch((error) => {
      // Le store a déjà fait le rollback en cas d'erreur, on affiche juste une notification
      console.error("Erreur lors de la persistance de l'ordre:", error);
    });
  };

  return (
    <div className="container mx-auto py-6 space-y-4">
      <WorkspaceHeader count={workspaces.length} />

      <CrudToolbar
        searchValue={searchValue}
        onSearch={setSearchValue}
        onCreate={handleCreate}
        view={view}
        onViewChange={setView}
        onRefresh={refresh}
      />

      <CrudTable
        data={filteredWorkspaces}
        columns={getWorkspaceColumns()}
        loading={false} // Le store ne gère pas encore isLoading, on pourrait l'ajouter
        rowKey="id"
        onEdit={handleEdit}
        onDelete={handleDelete}
        onReorder={handleReorder}
      />

      <WorkspaceDialog
        mode={dialogMode}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        workspace={selectedWorkspace}
        onSuccess={handleDialogSuccess}
      />

      <WorkspaceDeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        workspace={workspaceToDelete}
        onSuccess={handleDeleteSuccess}
      />
    </div>
  );
}

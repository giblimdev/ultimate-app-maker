// features/epic/components/EpicPage.tsx

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useEpicStore } from "@/stores/epicStore";
import { getEpicColumns } from "@/components/epic/EpicColumns";
import EpicHeader from "@/components/epic/EpicHeader";
import EpicDialog from "@/components/epic/EpicDialog";
import EpicDeleteDialog from "@/components/epic/EpicDeleteDialog";
import { CrudToolbar } from "@/components/crud/CrudToolbar";
import { CrudTable } from "@/components/crud/CrudTable";
import { reorderEpicsAction } from "@/actions/epic/reorderEpics";
import type { Epic } from "@/features/epic/epic.types";
import type { ViewType } from "@/components/crud/ViewSelector";

interface EpicPageProps {
  /** Données initiales (SSR) */
  initialEpics: Epic[];
  /** ID du projet parent */
  projectId: string;
  /** ID du team parent (pour revalidation) */
  teamId: string;
  /** ID du workspace (pour revalidation) */
  workspaceId: string;
  /** Nom du projet (optionnel, pour l'en‑tête) */
  projectName?: string;
}

/**
 * Conteneur principal de la gestion des epics d'un projet.
 * Orchestre l'affichage, les dialogues, et la persistance.
 */
export default function EpicPage({
  initialEpics,
  projectId,
  teamId,
  workspaceId,
  projectName,
}: EpicPageProps) {
  const router = useRouter();
  const {
    epics,
    setInitialData,
    applyReorder,
    rollbackReorder,
    moveUp,
    moveDown,
  } = useEpicStore();

  // États locaux pour la recherche et la vue
  const [searchValue, setSearchValue] = useState("");
  const [view, setView] = useState<ViewType>("table");
  const [isLoading, setIsLoading] = useState(false);

  // État pour le dialogue de création / édition
  const [dialogState, setDialogState] = useState<{
    mode: "create" | "edit";
    open: boolean;
    epic?: Epic | null;
  }>({
    mode: "create",
    open: false,
    epic: null,
  });

  // État pour le dialogue de suppression
  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    epic: Epic | null;
  }>({
    open: false,
    epic: null,
  });

  // Hydrater le store avec les données SSR
  useEffect(() => {
    setInitialData(initialEpics);
  }, [initialEpics, setInitialData]);

  // Rafraîchissement via router.refresh()
  const handleRefresh = () => {
    router.refresh();
  };

  // Handlers des dialogues
  const handleCreate = () => {
    setDialogState({ mode: "create", open: true, epic: null });
  };

  const handleEdit = (epic: Epic) => {
    setDialogState({ mode: "edit", open: true, epic });
  };

  const handleDelete = (epic: Epic) => {
    setDeleteDialogState({ open: true, epic });
  };

  // Persistance du réordre (DnD)
  const handleReorder = async (newData: Epic[]) => {
    applyReorder(newData);
    setIsLoading(true);
    try {
      const result = await reorderEpicsAction(
        projectId,
        workspaceId,
        teamId,
        newData.map((e) => e.id),
      );
      if (!result.success) throw new Error(result.error);
    } catch (error) {
      rollbackReorder();
      console.error(
        "Erreur lors de la persistance du réordre des epics:",
        error,
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Mouvement par flèches (haut)
  const handleMoveUp = async (epic: Epic) => {
    const newOrder = moveUp(epic.id);
    if (!newOrder) return;
    setIsLoading(true);
    try {
      const result = await reorderEpicsAction(
        projectId,
        workspaceId,
        teamId,
        newOrder.map((e) => e.id),
      );
      if (!result.success) throw new Error(result.error);
    } catch (error) {
      rollbackReorder();
      console.error("Erreur moveUp:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Mouvement par flèches (bas)
  const handleMoveDown = async (epic: Epic) => {
    const newOrder = moveDown(epic.id);
    if (!newOrder) return;
    setIsLoading(true);
    try {
      const result = await reorderEpicsAction(
        projectId,
        workspaceId,
        teamId,
        newOrder.map((e) => e.id),
      );
      if (!result.success) throw new Error(result.error);
    } catch (error) {
      rollbackReorder();
      console.error("Erreur moveDown:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Filtrage des données selon la recherche (côté client)
  const filteredEpics = epics.filter((e) =>
    e.name.toLowerCase().includes(searchValue.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {/* En‑tête */}
      <EpicHeader count={epics.length} projectName={projectName} />

      {/* Barre d'outils */}
      <CrudToolbar
        searchValue={searchValue}
        onSearch={setSearchValue}
        onCreate={handleCreate}
        view={view}
        onViewChange={setView}
        onRefresh={handleRefresh}
      />

      {/* Tableau */}
      <CrudTable
        data={filteredEpics}
        columns={getEpicColumns()}
        loading={isLoading}
        rowKey="id"
        onEdit={handleEdit}
        onDelete={handleDelete}
        onReorder={handleReorder}
        onMoveUp={handleMoveUp}
        onMoveDown={handleMoveDown}
        view={view}
      />

      {/* Dialogue de création / édition */}
      <EpicDialog
        mode={dialogState.mode}
        open={dialogState.open}
        onOpenChange={(open) => setDialogState((prev) => ({ ...prev, open }))}
        epic={dialogState.epic}
        projectId={projectId}
        workspaceId={workspaceId}
        teamId={teamId}
        onSuccess={handleRefresh}
      />

      {/* Dialogue de suppression */}
      <EpicDeleteDialog
        open={deleteDialogState.open}
        onOpenChange={(open) =>
          setDeleteDialogState((prev) => ({ ...prev, open }))
        }
        epic={deleteDialogState.epic}
        projectId={projectId}
        workspaceId={workspaceId}
        teamId={teamId}
        onSuccess={handleRefresh}
      />
    </div>
  );
}

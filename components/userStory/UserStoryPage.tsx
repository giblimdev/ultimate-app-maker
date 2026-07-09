//

/*
 path: "features/user-story/components/UserStoryPage.tsx",
    displayOrder: 4,
    role: "Conteneur principal et orchestrateur",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer UserStoryHeader, CrudToolbar, CrudTable, UserStoryDialog, UserStoryDeleteDialog",
      "Gérer les états locaux des dialogues",
      "Construire les colonnes via UserStoryColumns",
      "Fournir rowKey='id', onReorder, onMoveUp et onMoveDown à CrudTable",
      "Gérer search/view state",
    ],
    fonctionnement:
      "Composant client. Reçoit initialUserStories, projectId, teamId, workspaceId en props. Utilise useUserStoryStore.",
    useby: [
      "app/workspaces/.../user-stories/page.tsx",
      "app/workspaces/.../epics/[epicId]/user-stories/page.tsx",
    ],
    props: [
      "initialUserStories: UserStory[]",
      "projectId: string",
      "teamId: string", 
      "workspaceId: string",
      "epicId?: string", // optionnel, si on filtre par epic
    ],
    imports: [
      "useUserStoryStore",
      "UserStoryHeader",
      "CrudToolbar",
      "CrudTable",
      "UserStoryColumns",
      "UserStoryDialog",
      "UserStoryDeleteDialog",
      "useState",
      "useRouter",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Si epicId est fourni, on peut filtrer les user stories ou adapter le lien de création.",
    type: "component",
*/
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStoryStore } from "@/stores/userStoryStore";
import { getUserStoryColumns } from "@/components/userStory/UserStoryColumns";
import UserStoryHeader from "@/components/userStory/UserStoryHeader";
import UserStoryDialog from "@/components/userStory/UserStoryDialog";
import UserStoryDeleteDialog from "@/components/userStory/UserStoryDeleteDialog";
import { CrudToolbar } from "@/components/crud/CrudToolbar";
import { CrudTable } from "@/components/crud/CrudTable";
import { reorderUserStoriesAction } from "@/actions/userStory/reorderUserStories";
import type { UserStory } from "@/features/user-story/user-story.types";
import type { ViewType } from "@/components/crud/ViewSelector";

interface UserStoryPageProps {
  /** Données initiales (SSR) */
  initialUserStories: UserStory[];
  /** ID du projet parent */
  projectId: string;
  /** ID de l'équipe parente (pour revalidation) */
  teamId: string;
  /** ID du workspace parent (pour revalidation) */
  workspaceId: string;
  /** ID de l'epic (optionnel, si on est sur la page d'un epic) */
  epicId?: string;
  /** Nom du projet (optionnel, pour l'en‑tête) */
  projectName?: string;
  /** Nom de l'epic (optionnel, pour l'en‑tête) */
  epicName?: string;
}

/**
 * Conteneur principal de la gestion des user stories d'un projet ou d'un epic.
 * Orchestre l'affichage, les dialogues, et la persistance.
 */
export default function UserStoryPage({
  initialUserStories,
  projectId,
  teamId,
  workspaceId,
  epicId,
  projectName,
  epicName,
}: UserStoryPageProps) {
  const router = useRouter();
  const {
    userStories,
    setInitialData,
    applyReorder,
    rollbackReorder,
    moveUp,
    moveDown,
  } = useUserStoryStore();

  // États locaux pour la recherche et la vue
  const [searchValue, setSearchValue] = useState("");
  const [view, setView] = useState<ViewType>("table");
  const [isLoading, setIsLoading] = useState(false);

  // État pour le dialogue de création / édition
  const [dialogState, setDialogState] = useState<{
    mode: "create" | "edit";
    open: boolean;
    userStory?: UserStory | null;
  }>({
    mode: "create",
    open: false,
    userStory: null,
  });

  // État pour le dialogue de suppression
  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    userStory: UserStory | null;
  }>({
    open: false,
    userStory: null,
  });

  // Hydrater le store avec les données SSR
  useEffect(() => {
    setInitialData(initialUserStories);
  }, [initialUserStories, setInitialData]);

  // Rafraîchissement via router.refresh()
  const handleRefresh = () => {
    router.refresh();
  };

  // Handlers des dialogues
  const handleCreate = () => {
    setDialogState({ mode: "create", open: true, userStory: null });
  };

  const handleEdit = (userStory: UserStory) => {
    setDialogState({ mode: "edit", open: true, userStory });
  };

  const handleDelete = (userStory: UserStory) => {
    setDeleteDialogState({ open: true, userStory });
  };

  // Persistance du réordre (DnD)
  const handleReorder = async (newData: UserStory[]) => {
    applyReorder(newData);
    setIsLoading(true);
    try {
      const result = await reorderUserStoriesAction({
        projectId,
        workspaceId,
        teamId,
        orderedIds: newData.map((u) => u.id),
      });
      if (!result.success) throw new Error(result.error);
    } catch (error) {
      rollbackReorder();
      console.error(
        "Erreur lors de la persistance du réordre des user stories:",
        error,
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Mouvement par flèches (haut)
  const handleMoveUp = async (userStory: UserStory) => {
    const newOrder = moveUp(userStory.id);
    if (!newOrder) return;
    setIsLoading(true);
    try {
      const result = await reorderUserStoriesAction({
        projectId,
        workspaceId,
        teamId,
        orderedIds: newOrder.map((u) => u.id),
      });
      if (!result.success) throw new Error(result.error);
    } catch (error) {
      rollbackReorder();
      console.error("Erreur moveUp:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Mouvement par flèches (bas)
  const handleMoveDown = async (userStory: UserStory) => {
    const newOrder = moveDown(userStory.id);
    if (!newOrder) return;
    setIsLoading(true);
    try {
      const result = await reorderUserStoriesAction({
        projectId,
        workspaceId,
        teamId,
        orderedIds: newOrder.map((u) => u.id),
      });
      if (!result.success) throw new Error(result.error);
    } catch (error) {
      rollbackReorder();
      console.error("Erreur moveDown:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Filtrage des données selon la recherche (côté client)
  const filteredUserStories = userStories.filter((u) =>
    u.name.toLowerCase().includes(searchValue.toLowerCase()),
  );

  // Colonnes avec liens (si on a les IDs pour construire les URLs)
  const columns = getUserStoryColumns({ workspaceId, teamId, projectId });

  return (
    <div className="space-y-6">
      {/* En‑tête */}
      <UserStoryHeader
        count={userStories.length}
        projectName={projectName}
        epicName={epicName}
      />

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
        data={filteredUserStories}
        columns={columns}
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
      <UserStoryDialog
        mode={dialogState.mode}
        open={dialogState.open}
        onOpenChange={(open) => setDialogState((prev) => ({ ...prev, open }))}
        userStory={dialogState.userStory}
        projectId={projectId}
        workspaceId={workspaceId}
        teamId={teamId}
        epicId={epicId}
        onSuccess={handleRefresh}
      />

      {/* Dialogue de suppression */}
      <UserStoryDeleteDialog
        open={deleteDialogState.open}
        onOpenChange={(open) =>
          setDeleteDialogState((prev) => ({ ...prev, open }))
        }
        userStory={deleteDialogState.userStory}
        projectId={projectId}
        workspaceId={workspaceId}
        teamId={teamId}
        onSuccess={handleRefresh}
      />
    </div>
  );
}

//

/*
 path: "components/project/ProjectPage.tsx",
    displayOrder: 2,
    role: "Conteneur principal et orchestrateur (comme WorkspacePage/TeamPage)",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer ProjectHeader, CrudToolbar, CrudTable, ProjectDialog, ProjectDeleteDialog",
      "Gérer les états locaux des dialogues",
      "Construire les colonnes via ProjectColumns",
      "Fournir rowKey='id', onReorder, onMoveUp et onMoveDown à CrudTable",
      "Gérer search/view state",
    ],
    fonctionnement:
      "Composant client. Reçoit initialProjects, teamId, workspaceId en props. Utilise useProjectStore.",
    useby: ["app/workspaces/[workspaceId]/teams/[teamId]/projects/page.tsx"],
    props: [
      "initialProjects: Project[]",
      "teamId: string",
      "workspaceId: string",
    ],
    imports: [
      "useProjectStore",
      "ProjectHeader",
      "CrudToolbar",
      "CrudTable",
      "ProjectColumns",
      "ProjectDialog",
      "ProjectDeleteDialog",
      "useState",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Les flèches (onMoveUp/onMoveDown) doivent être branchées sur le store.",
    type: "component",
  },
*/
// features/project/components/ProjectPage.tsx

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useProjectStore } from "@/stores/projectStore";
import { getProjectColumns } from "@/components/project/ProjectColumns";
import ProjectHeader from "@/components/project/ProjectHeader";
import ProjectDialog from "@/components/project/ProjectDialog";
import ProjectDeleteDialog from "@/components/project/ProjectDeleteDialog";
import { CrudToolbar } from "@/components/crud/CrudToolbar";
import { CrudTable } from "@/components/crud/CrudTable";
import { reorderProjectsAction } from "@/actions/project/reorderProjects";
import type { Project } from "@/features/project/project.types";
import type { ViewType } from "@/components/crud/ViewSelector";

interface ProjectPageProps {
  /** Données initiales (SSR) */
  initialProjects: Project[];
  /** ID de l'équipe parente */
  teamId: string;
  /** ID du workspace parent (pour revalidation) */
  workspaceId: string;
  /** Nom de l'équipe (optionnel, pour l'en‑tête) */
  teamName?: string;
}

/**
 * Conteneur principal de la gestion des projets d'une équipe.
 * Orchestre l'affichage, les dialogues, et la persistance.
 */
export default function ProjectPage({
  initialProjects,
  teamId,
  workspaceId,
  teamName,
}: ProjectPageProps) {
  const router = useRouter();
  const {
    projects,
    setInitialData,
    applyReorder,
    rollbackReorder,
    moveUp,
    moveDown,
  } = useProjectStore();

  // États locaux pour la recherche et la vue
  const [searchValue, setSearchValue] = useState("");
  const [view, setView] = useState<ViewType>("table");
  const [isLoading, setIsLoading] = useState(false);

  // État pour le dialogue de création / édition
  const [dialogState, setDialogState] = useState<{
    mode: "create" | "edit";
    open: boolean;
    project?: Project | null;
  }>({
    mode: "create",
    open: false,
    project: null,
  });

  // État pour le dialogue de suppression
  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    project: Project | null;
  }>({
    open: false,
    project: null,
  });

  // Hydrater le store avec les données SSR
  useEffect(() => {
    setInitialData(initialProjects);
  }, [initialProjects, setInitialData]);

  // Rafraîchissement via router.refresh()
  const handleRefresh = () => {
    router.refresh();
  };

  // Handlers des dialogues
  const handleCreate = () => {
    setDialogState({ mode: "create", open: true, project: null });
  };

  const handleEdit = (project: Project) => {
    setDialogState({ mode: "edit", open: true, project });
  };

  const handleDelete = (project: Project) => {
    setDeleteDialogState({ open: true, project });
  };

  // Persistance du réordre (DnD)
  const handleReorder = async (newData: Project[]) => {
    applyReorder(newData);
    setIsLoading(true);
    try {
      const result = await reorderProjectsAction(
        teamId,
        workspaceId,
        newData.map((p) => p.id),
      );
      if (!result.success) throw new Error(result.error);
    } catch (error) {
      rollbackReorder();
      console.error(
        "Erreur lors de la persistance du réordre des projets:",
        error,
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Mouvement par flèches (haut)
  const handleMoveUp = async (project: Project) => {
    const newOrder = moveUp(project.id);
    if (!newOrder) return;
    setIsLoading(true);
    try {
      const result = await reorderProjectsAction(
        teamId,
        workspaceId,
        newOrder.map((p) => p.id),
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
  const handleMoveDown = async (project: Project) => {
    const newOrder = moveDown(project.id);
    if (!newOrder) return;
    setIsLoading(true);
    try {
      const result = await reorderProjectsAction(
        teamId,
        workspaceId,
        newOrder.map((p) => p.id),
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
  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchValue.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {/* En‑tête */}
      <ProjectHeader count={projects.length} teamName={teamName} />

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
        data={filteredProjects}
        columns={getProjectColumns()}
        loading={isLoading}
        rowKey="id"
        onEdit={handleEdit}
        onDelete={handleDelete}
        onReorder={handleReorder}
        onMoveUp={handleMoveUp}
        onMoveDown={handleMoveDown}
      />

      {/* Dialogue de création / édition */}
      <ProjectDialog
        mode={dialogState.mode}
        open={dialogState.open}
        onOpenChange={(open) => setDialogState((prev) => ({ ...prev, open }))}
        project={dialogState.project}
        teamId={teamId}
        workspaceId={workspaceId}
        onSuccess={handleRefresh}
      />

      {/* Dialogue de suppression */}
      <ProjectDeleteDialog
        open={deleteDialogState.open}
        onOpenChange={(open) =>
          setDeleteDialogState((prev) => ({ ...prev, open }))
        }
        project={deleteDialogState.project}
        teamId={teamId}
        workspaceId={workspaceId}
        onSuccess={handleRefresh}
      />
    </div>
  );
}

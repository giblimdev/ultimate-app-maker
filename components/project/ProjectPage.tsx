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
  initialProjects: Project[];
  teamId: string;
  workspaceId: string;
  teamName?: string;
}

export default function ProjectPage({
  initialProjects,
  teamId,
  workspaceId,
  teamName,
}: ProjectPageProps) {
  // 🔥 LOG des props reçues
  console.log("[ProjectPage] Props reçues :", {
    initialProjectsLength: initialProjects.length,
    teamId,
    workspaceId,
    teamName,
  });

  const router = useRouter();
  const {
    projects,
    setInitialData,
    applyReorder,
    rollbackReorder,
    moveUp,
    moveDown,
  } = useProjectStore();

  const [searchValue, setSearchValue] = useState("");
  const [view, setView] = useState<ViewType>("table");
  const [isLoading, setIsLoading] = useState(false);

  const [dialogState, setDialogState] = useState<{
    mode: "create" | "edit";
    open: boolean;
    project?: Project | null;
  }>({
    mode: "create",
    open: false,
    project: null,
  });

  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    project: Project | null;
  }>({
    open: false,
    project: null,
  });

  useEffect(() => {
    console.log(
      "[ProjectPage] Hydratation du store avec",
      initialProjects.length,
      "projets",
    );
    setInitialData(initialProjects);
  }, [initialProjects, setInitialData]);

  const handleRefresh = () => {
    console.log("[ProjectPage] Rafraîchissement");
    router.refresh();
  };

  const handleCreate = () => {
    console.log(
      "[ProjectPage] handleCreate - workspaceId:",
      workspaceId,
      "teamId:",
      teamId,
    );
    setDialogState({ mode: "create", open: true, project: null });
  };

  const handleEdit = (project: Project) => {
    console.log("[ProjectPage] handleEdit - projectId:", project.id);
    setDialogState({ mode: "edit", open: true, project });
  };

  const handleDelete = (project: Project) => {
    console.log("[ProjectPage] handleDelete - projectId:", project.id);
    setDeleteDialogState({ open: true, project });
  };

  const handleReorder = async (newData: Project[]) => {
    console.log("[ProjectPage] handleReorder - nb projets:", newData.length);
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

  const handleMoveUp = async (project: Project) => {
    console.log("[ProjectPage] handleMoveUp - projectId:", project.id);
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

  const handleMoveDown = async (project: Project) => {
    console.log("[ProjectPage] handleMoveDown - projectId:", project.id);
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

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchValue.toLowerCase()),
  );

  // 🔥 LOG pour vérifier que les colonnes reçoivent les IDs
  const columns = getProjectColumns({ workspaceId, teamId });
  console.log(
    "[ProjectPage] Colonnes générées avec workspaceId:",
    workspaceId,
    "teamId:",
    teamId,
  );

  return (
    <div className="space-y-6">
      <ProjectHeader count={projects.length} teamName={teamName} />

      <CrudToolbar
        searchValue={searchValue}
        onSearch={setSearchValue}
        onCreate={handleCreate}
        view={view}
        onViewChange={setView}
        onRefresh={handleRefresh}
      />

      <CrudTable
        data={filteredProjects}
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

      <ProjectDialog
        mode={dialogState.mode}
        open={dialogState.open}
        onOpenChange={(open) => setDialogState((prev) => ({ ...prev, open }))}
        project={dialogState.project}
        teamId={teamId}
        workspaceId={workspaceId}
        onSuccess={handleRefresh}
      />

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

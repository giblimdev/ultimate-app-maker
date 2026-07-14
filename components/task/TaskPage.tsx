//

/*
 path: "components/task/TaskPage.tsx",
    displayOrder: 2,
    role: "Conteneur principal et orchestrateur de la page Task",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer TaskHeader, CrudToolbar, CrudTable, TaskDialog, TaskDeleteDialog",
      "Gérer les états locaux des dialogues : { mode: 'create'|'edit', open: boolean, target: Task|null }",
      "Construire les colonnes via TaskColumns et les passer à CrudTable",
      "Fournir rowKey='id' et onReorder à CrudTable (DnD) : onReorder appelle store.reorderTasks puis store.commitReorder()",
      "Fournir search/view state à CrudToolbar (état local)",
      "Gérer le filtrage par userStory (via paramètre d'URL ou sélecteur)",
    ],
    fonctionnement:
      "Composant client. Reçoit initialTasks en props. Utilise useTaskStore.",
    useby: ["app/tasks/page.tsx"],
    props: ["initialTasks: Task[]"],
    imports: [
      "useTaskStore",
      "TaskHeader",
      "CrudToolbar",
      "CrudTable",
      "TaskColumns",
      "TaskDialog",
      "TaskDeleteDialog",
      "useState",
      "useSearchParams",
    ], 
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",

*/
// components/task/TaskPage.tsx
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTaskStore } from "@/stores/taskStore";
import TaskHeader from "./TaskHeader";
import { CrudToolbar } from "@/components/crud/CrudToolbar";
import { CrudTable } from "@/components/crud/CrudTable";
import type { ViewType } from "@/components/crud/ViewSelector";
import { getTaskColumns } from "./TaskColumns";
import TaskDialog from "./TaskDialog";
import TaskDeleteDialog from "./TaskDeleteDialog";
import type { Task } from "@/features/task/task.types";
import type { UserStory, User } from "@/lib/generated/prisma/client";

interface TaskPageProps {
  initialTasks: Task[];
  userStories: UserStory[];
  users: User[];
}

/**
 * Conteneur principal de la page des tâches.
 * Hydrate le store avec les données SSR, orchestre les sous-composants,
 * gère les dialogues de création/édition/suppression et le réordonnancement.
 */
export default function TaskPage({
  initialTasks,
  userStories,
  users,
}: TaskPageProps) {
  const store = useTaskStore();
  const searchParams = useSearchParams();

  // États locaux pour les dialogues
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogTask, setDialogTask] = useState<Task | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTask, setDeleteTask] = useState<Task | null>(null);

  // État local pour la recherche et la vue
  const [searchValue, setSearchValue] = useState("");
  const [view, setView] = useState<ViewType>("table");

  // 1. Hydrater le store avec les données SSR
  useEffect(() => {
    store.setInitialData(initialTasks);
  }, [initialTasks, store]);

  // 2. Appliquer le filtre userStoryId depuis l'URL
  useEffect(() => {
    const userStoryId = searchParams.get("userStoryId");
    if (userStoryId) {
      store.setFilters({ userStoryId });
    }
  }, [searchParams, store]);

  // Gestionnaires d'ouverture des dialogues
  const handleCreate = () => {
    setDialogMode("create");
    setDialogTask(null);
    setDialogOpen(true);
  };

  const handleEdit = (task: Task) => {
    setDialogMode("edit");
    setDialogTask(task);
    setDialogOpen(true);
  };

  const handleDelete = (task: Task) => {
    setDeleteTask(task);
    setDeleteDialogOpen(true);
  };

  // Rafraîchir le store après une opération réussie
  const handleSuccess = () => {
    store.refresh();
  };

  // Gérer le réordonnancement (DnD)
  const handleReorder = (newOrder: Task[]) => {
    store.reorderTasks(newOrder);
    store.commitReorder();
  };

  // Récupérer les colonnes
  const columns = getTaskColumns();

  // Trouver le nom de la user story pour l'en-tête (optionnel)
  const userStoryName = userStories.find(
    (us) => us.id === store.filters.userStoryId,
  )?.name;

  return (
    <div className="space-y-4">
      <TaskHeader count={store.tasks.length} userStoryName={userStoryName} />
      <CrudToolbar
        searchValue={searchValue}
        onSearch={setSearchValue}
        onCreate={handleCreate}
        view={view}
        onViewChange={setView}
        onRefresh={() => store.refresh()}
      />
      <CrudTable
        data={store.tasks}
        columns={columns}
        rowKey="id"
        loading={store.isLoading}
        view={view}
        onReorder={handleReorder}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <TaskDialog
        mode={dialogMode}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        task={dialogTask}
        onSuccess={handleSuccess}
        userStories={userStories}
        users={users}
      />
      <TaskDeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        task={deleteTask}
        onSuccess={handleSuccess}
      />
    </div>
  );
}

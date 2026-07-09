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
  initialEpics: Epic[];
  projectId: string;
  teamId: string;
  workspaceId: string;
  projectName?: string;
}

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

  const [searchValue, setSearchValue] = useState("");
  const [view, setView] = useState<ViewType>("table");
  const [isLoading, setIsLoading] = useState(false);

  const [dialogState, setDialogState] = useState<{
    mode: "create" | "edit";
    open: boolean;
    epic?: Epic | null;
  }>({
    mode: "create",
    open: false,
    epic: null,
  });

  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    epic: Epic | null;
  }>({
    open: false,
    epic: null,
  });

  useEffect(() => {
    setInitialData(initialEpics);
  }, [initialEpics, setInitialData]);

  const handleRefresh = () => {
    router.refresh();
  };

  const handleCreate = () => {
    setDialogState({ mode: "create", open: true, epic: null });
  };

  const handleEdit = (epic: Epic) => {
    setDialogState({ mode: "edit", open: true, epic });
  };

  const handleDelete = (epic: Epic) => {
    setDeleteDialogState({ open: true, epic });
  };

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

  const filteredEpics = epics.filter((e) =>
    e.name.toLowerCase().includes(searchValue.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <EpicHeader count={epics.length} projectName={projectName} />

      <CrudToolbar
        searchValue={searchValue}
        onSearch={setSearchValue}
        onCreate={handleCreate}
        view={view}
        onViewChange={setView}
        onRefresh={handleRefresh}
      />

      <CrudTable
        data={filteredEpics}
        columns={getEpicColumns({ workspaceId, teamId, projectId })}
        loading={isLoading}
        rowKey="id"
        onEdit={handleEdit}
        onDelete={handleDelete}
        onReorder={handleReorder}
        onMoveUp={handleMoveUp}
        onMoveDown={handleMoveDown}
        view={view}
      />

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

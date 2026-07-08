//
/*
 path: "components/persona/PersonaPage.tsx",
    displayOrder: 2,
    role: "Conteneur principal et orchestrateur (comme WorkspacePage/TeamPage/ProjectPage)",
    responsibilities: [
      "Hydrater le store avec les données SSR (setInitialData)",
      "Orchestrer PersonaHeader, CrudToolbar, CrudTable, PersonaDialog, PersonaDeleteDialog",
      "Gérer les états locaux des dialogues",
      "Construire les colonnes via PersonaColumns",
      "Fournir rowKey='id', onReorder, onMoveUp et onMoveDown à CrudTable",
      "Gérer search/view state",
    ],
    fonctionnement:
      "Composant client. Reçoit initialPersonas, projectId, teamId, workspaceId en props. Utilise usePersonaStore.",
    useby: [
      "app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/personas/page.tsx",
    ],
    props: [
      "initialPersonas: Persona[]",
      "projectId: string",
      "teamId: string",
      "workspaceId: string",
    ],
    imports: [
      "usePersonaStore",
      "PersonaHeader",
      "CrudToolbar",
      "CrudTable",
      "PersonaColumns",
      "PersonaDialog",
      "PersonaDeleteDialog",
      "useState",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Les flèches (onMoveUp/onMoveDown) doivent être branchées sur le store.",
    type: "component",
  },

*/
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePersonaStore } from "@/stores/personaStore";
import { getPersonaColumns } from "@/components/persona/PersonaColumns";
import PersonaHeader from "@/components/persona/PersonaHeader";
import PersonaDialog from "@/components/persona/PersonaDialog";
import PersonaDeleteDialog from "@/components/persona/PersonaDeleteDialog";
import { CrudToolbar } from "@/components/crud/CrudToolbar";
import { CrudTable } from "@/components/crud/CrudTable";
import { reorderPersonasAction } from "@/actions/persona/reorderPersonas";
import type { Persona } from "@/features/persona/persona.types";
import type { ViewType } from "@/components/crud/ViewSelector";

interface PersonaPageProps {
  /** Données initiales (SSR) */
  initialPersonas: Persona[];
  /** ID du projet parent */
  projectId: string;
  /** ID de l'équipe parente (pour revalidation) */
  teamId: string;
  /** ID du workspace parent (pour revalidation) */
  workspaceId: string;
  /** Nom du projet (optionnel, pour l'en‑tête) */
  projectName?: string;
}

/**
 * Conteneur principal de la gestion des personas d'un projet.
 * Orchestre l'affichage, les dialogues, et la persistance.
 */
export default function PersonaPage({
  initialPersonas,
  projectId,
  teamId,
  workspaceId,
  projectName,
}: PersonaPageProps) {
  const router = useRouter();
  const {
    personas,
    setInitialData,
    applyReorder,
    rollbackReorder,
    moveUp,
    moveDown,
  } = usePersonaStore();

  // États locaux pour la recherche et la vue
  const [searchValue, setSearchValue] = useState("");
  const [view, setView] = useState<ViewType>("table");
  const [isLoading, setIsLoading] = useState(false);

  // État pour le dialogue de création / édition
  const [dialogState, setDialogState] = useState<{
    mode: "create" | "edit";
    open: boolean;
    persona?: Persona | null;
  }>({
    mode: "create",
    open: false,
    persona: null,
  });

  // État pour le dialogue de suppression
  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    persona: Persona | null;
  }>({
    open: false,
    persona: null,
  });

  // Hydrater le store avec les données SSR
  useEffect(() => {
    setInitialData(initialPersonas);
  }, [initialPersonas, setInitialData]);

  // Rafraîchissement via router.refresh()
  const handleRefresh = () => {
    router.refresh();
  };

  // Handlers des dialogues
  const handleCreate = () => {
    setDialogState({ mode: "create", open: true, persona: null });
  };

  const handleEdit = (persona: Persona) => {
    setDialogState({ mode: "edit", open: true, persona });
  };

  const handleDelete = (persona: Persona) => {
    setDeleteDialogState({ open: true, persona });
  };

  // Persistance du réordre (DnD)
  const handleReorder = async (newData: Persona[]) => {
    applyReorder(newData);
    setIsLoading(true);
    try {
      const result = await reorderPersonasAction({
        projectId,
        teamId,
        workspaceId,
        orderedIds: newData.map((p) => p.id),
      });
      if (!result.success) throw new Error(result.error);
    } catch (error) {
      rollbackReorder();
      console.error(
        "Erreur lors de la persistance du réordre des personas:",
        error,
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Mouvement par flèches (haut)
  const handleMoveUp = async (persona: Persona) => {
    const newOrder = moveUp(persona.id);
    if (!newOrder) return;
    setIsLoading(true);
    try {
      const result = await reorderPersonasAction({
        projectId,
        teamId,
        workspaceId,
        orderedIds: newOrder.map((p) => p.id),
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
  const handleMoveDown = async (persona: Persona) => {
    const newOrder = moveDown(persona.id);
    if (!newOrder) return;
    setIsLoading(true);
    try {
      const result = await reorderPersonasAction({
        projectId,
        teamId,
        workspaceId,
        orderedIds: newOrder.map((p) => p.id),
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
  const filteredPersonas = personas.filter((p) =>
    p.name.toLowerCase().includes(searchValue.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {/* En‑tête */}
      <PersonaHeader count={personas.length} projectName={projectName} />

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
        data={filteredPersonas}
        columns={getPersonaColumns()}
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
      <PersonaDialog
        mode={dialogState.mode}
        open={dialogState.open}
        onOpenChange={(open) => setDialogState((prev) => ({ ...prev, open }))}
        persona={dialogState.persona}
        projectId={projectId}
        teamId={teamId}
        workspaceId={workspaceId}
        onSuccess={handleRefresh}
      />

      {/* Dialogue de suppression */}
      <PersonaDeleteDialog
        open={deleteDialogState.open}
        onOpenChange={(open) =>
          setDeleteDialogState((prev) => ({ ...prev, open }))
        }
        persona={deleteDialogState.persona}
        projectId={projectId}
        teamId={teamId}
        workspaceId={workspaceId}
        onSuccess={handleRefresh}
      />
    </div>
  );
}

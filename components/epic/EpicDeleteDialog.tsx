// features/epic/components/EpicDeleteDialog.tsx

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/dialog/ConfirmDialog";
import { deleteEpicAction } from "@/actions/epic/deleteEpic";
import type { Epic } from "@/features/epic/epic.types";

interface EpicDeleteDialogProps {
  /** Contrôle l'ouverture/fermeture du dialogue */
  open: boolean;
  /** Callback pour changer l'état d'ouverture */
  onOpenChange: (open: boolean) => void;
  /** L'epic à supprimer */
  epic: Epic | null;
  /** ID du projet parent */
  projectId: string;
  /** ID du workspace (pour revalidation) */
  workspaceId: string;
  /** ID de l'équipe (pour revalidation) */
  teamId: string;
  /** Callback après suppression réussie */
  onSuccess: () => void;
}

/**
 * Dialogue de confirmation de suppression d'un epic.
 * Utilise le composant générique ConfirmDialog.
 * Affiche le nom de l'epic dans le message.
 */
export default function EpicDeleteDialog({
  open,
  onOpenChange,
  epic,
  projectId,
  workspaceId,
  teamId,
  onSuccess,
}: EpicDeleteDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    if (!epic) return;
    setIsLoading(true);

    try {
      const result = await deleteEpicAction(
        epic.id,
        projectId,
        workspaceId,
        teamId,
      );

      if (result.success) {
        toast.success(`Epic "${epic.name}" supprimé avec succès`);
        onOpenChange(false);
        onSuccess();
      } else {
        toast.error(result.error || "Une erreur est survenue");
      }
    } catch (error) {
      console.error("Erreur lors de la suppression de l'epic:", error);
      toast.error("Erreur inattendue, veuillez réessayer");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ConfirmDialog
      open={open}
      onClose={() => onOpenChange(false)}
      onConfirm={handleConfirm}
      title="Supprimer l'epic"
      description={
        `Êtes-vous sûr de vouloir supprimer l'epic "${epic?.name}" ?\n\n` +
        "Cette action est irréversible et supprimera toutes les données associées (user stories, tâches, etc.)."
      }
      confirmLabel="Supprimer"
      loading={isLoading}
    />
  );
}

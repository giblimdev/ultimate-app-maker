//

/*
path: "/components/workSpace/WorkspaceDeleteDialog.tsx",
    displayOrder: 7,
    role: "Confirmation de suppression",
    responsibilities: [
      "Afficher un message de confirmation avec le nom du workspace ciblé",
      "Appeler deleteWorkspaceAction au clic sur Confirmer",
      "Afficher les notifications de succès ou d'erreur",
    ],
    fonctionnement:
      "Utilise ConfirmDialog (générique). Au confirm, appelle deleteWorkspaceAction(workspace.id) puis onSuccess().",
    useby: ["features/workspace/components/WorkspacePage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "workspace: Workspace | null",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog", "deleteWorkspaceAction", "useToast"],
    sideEffects: [],
    status: "a_creer",
    type: "component",

*/
// components/workSpace/WorkspaceDeleteDialog.tsx

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/dialog/ConfirmDialog";
import { deleteWorkspaceAction } from "@/actions/workspace/deleteWorkspace";
import type { Workspace } from "@/features/workspace/workspace.types";

interface WorkspaceDeleteDialogProps {
  /** Contrôle l'ouverture du dialogue */
  open: boolean;
  /** Callback pour changer l'état d'ouverture */
  onOpenChange: (open: boolean) => void;
  /** Workspace à supprimer (peut être null si aucun sélectionné) */
  workspace: Workspace | null;
  /** Callback appelé après succès de la suppression (refresh du store) */
  onSuccess: () => void;
}

/**
 * Dialogue de confirmation pour la suppression d'un workspace.
 * Utilise ConfirmDialog (générique) pour l'UI.
 * Appelle deleteWorkspaceAction et gère les notifications.
 */
export function WorkspaceDeleteDialog({
  open,
  onOpenChange,
  workspace,
  onSuccess,
}: WorkspaceDeleteDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!workspace) return;

    setIsDeleting(true);
    try {
      const result = await deleteWorkspaceAction(workspace.id);
      if (result.success) {
        toast.success(`Workspace "${workspace.name}" supprimé avec succès`);
        onOpenChange(false);
        onSuccess();
      } else {
        toast.error(result.error || "Erreur lors de la suppression");
      }
    } catch (error) {
      console.error("Erreur deleteWorkspace:", error);
      toast.error("Erreur inattendue, veuillez réessayer");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <ConfirmDialog
      open={open}
      title="Supprimer le workspace"
      description={
        workspace
          ? `Êtes-vous sûr de vouloir supprimer le workspace "${workspace.name}" ? Cette action est irréversible.`
          : "Aucun workspace sélectionné."
      }
      confirmLabel="Supprimer"
      loading={isDeleting}
      onConfirm={handleDelete}
      onClose={() => onOpenChange(false)}
    />
  );
}

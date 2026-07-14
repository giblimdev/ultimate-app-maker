//

/*

 path: "components/task/TaskDeleteDialog.tsx",
    displayOrder: 7,
    role: "Confirmation de suppression",
    responsibilities: [
      "Afficher un message de confirmation avec le titre de la tâche",
      "Appeler deleteTaskAction au clic sur Confirmer",
      "Afficher les notifications de succès ou d'erreur",
    ],
    fonctionnement: "Utilise ConfirmDialog (générique).",
    useby: ["components/task/TaskPage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "task: Task | null",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog", "deleteTaskAction", "useToast"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component", 

*/
// components/task/TaskDeleteDialog.tsx
"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/dialog/ConfirmDialog";
import { deleteTaskAction } from "@/actions/task/deleteTask";
import type { Task } from "@/features/task/task.types";

interface TaskDeleteDialogProps {
  /** Contrôle l'ouverture/fermeture du dialogue */
  open: boolean;
  /** Callback pour changer l'état d'ouverture */
  onOpenChange: (open: boolean) => void;
  /** La tâche à supprimer */
  task: Task | null;
  /** Callback après suppression réussie */
  onSuccess: () => void;
}

/**
 * Dialogue de confirmation de suppression d'une tâche.
 * Utilise le composant générique ConfirmDialog.
 * Affiche le titre de la tâche dans le message.
 */
export default function TaskDeleteDialog({
  open,
  onOpenChange,
  task,
  onSuccess,
}: TaskDeleteDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    if (!task) return;
    setIsLoading(true);

    try {
      const result = await deleteTaskAction(task.id);

      if (result.success) {
        toast.success(`Tâche "${task.title}" supprimée avec succès`);
        onOpenChange(false);
        onSuccess();
      } else {
        toast.error(result.error || "Une erreur est survenue");
      }
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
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
      title="Supprimer la tâche"
      description={
        `Êtes-vous sûr de vouloir supprimer la tâche "${task?.title}" ?\n\n` +
        "Cette action est irréversible."
      }
      confirmLabel="Supprimer"
      loading={isLoading}
    />
  );
}

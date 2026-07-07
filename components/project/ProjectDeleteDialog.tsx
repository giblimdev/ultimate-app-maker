//

/*
  path: "features/project/components/ProjectDeleteDialog.tsx",
    displayOrder: 7,
    role: "Confirmation de suppression (utilise ConfirmDialog)",
    responsibilities: [
      "Afficher un message avec le nom du projet ciblé",
      "Appeler deleteProjectAction",
      "Afficher les notifications",
    ],
    fonctionnement: "Utilise ConfirmDialog.",
    useby: ["features/project/components/ProjectPage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "project: Project | null",
      "teamId: string",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog", "deleteProjectAction", "useToast"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",


*/
// features/project/components/ProjectDeleteDialog.tsx

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/dialog/ConfirmDialog";
import { deleteProjectAction } from "@/actions/project/deleteProject";
import type { Project } from "@/features/project/project.types";

interface ProjectDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project | null;
  teamId: string;
  workspaceId: string; // <-- AJOUTÉ
  onSuccess: () => void;
}

export default function ProjectDeleteDialog({
  open,
  onOpenChange,
  project,
  teamId,
  workspaceId,
  onSuccess,
}: ProjectDeleteDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    if (!project) return;
    setIsLoading(true);

    try {
      const result = await deleteProjectAction(project.id, teamId, workspaceId);

      if (result.success) {
        toast.success(`Projet "${project.name}" supprimé avec succès`);
        onOpenChange(false);
        onSuccess();
      } else {
        toast.error(result.error || "Une erreur est survenue");
      }
    } catch (error) {
      console.error("Erreur lors de la suppression du projet:", error);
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
      title="Supprimer le projet"
      description={
        `Êtes-vous sûr de vouloir supprimer le projet "${project?.name}" ?\n\n` +
        "Cette action est irréversible et supprimera toutes les données associées (schémas, épics, personas, user stories, features, artefacts, sprints)."
      }
      confirmLabel="Supprimer"
      loading={isLoading}
    />
  );
}

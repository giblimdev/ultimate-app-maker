//

/*
path: "components/project/ProjectDialog.tsx",
    displayOrder: 6,
    role: "Dialogue unique de création ET de modification (utilise CrudFormDialog)",
    responsibilities: [
      "Gérer l'ouverture/fermeture",
      "Afficher ProjectForm avec les bonnes valeurs",
      "En mode 'create' : appelle createProjectAction",
      "En mode 'edit' : pré‑remplit via projectMapper.toForm(project), appelle updateProjectAction",
      "Afficher les notifications (toast)",
      "Appeler onSuccess() pour rafraîchir le store",
    ],
    fonctionnement: "Wrapper de CrudFormDialog.",
    useby: ["features/project/components/ProjectPage.tsx"],
    props: [
      "mode: 'create' | 'edit'",
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "project?: Project | null",
      "teamId: string",
      "onSuccess: () => void",
    ],
    imports: [
      "CrudFormDialog",
      "ProjectForm",
      "createProjectAction",
      "updateProjectAction",
      "projectMapper (toForm)",
      "useToast",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",


*/
// components/project/ProjectDialog.tsx

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CrudFormDialog } from "@/components/crud/CrudFormDialog";
import ProjectForm from "@/components/project/ProjectForm";
import { createProjectAction } from "@/actions/project/createProject";
import { updateProjectAction } from "@/actions/project/updateProject";
import { projectMapper } from "@/features/project/project.mapper";
import type { Project } from "@/features/project/project.types";
import type { CreateProjectInput } from "@/lib/validation/project";

interface ProjectDialogProps {
  /** Mode : 'create' ou 'edit' */
  mode: "create" | "edit";
  /** Contrôle l'ouverture/fermeture du dialogue */
  open: boolean;
  /** Callback pour changer l'état d'ouverture */
  onOpenChange: (open: boolean) => void;
  /** Le projet à éditer (uniquement en mode 'edit') */
  project?: Project | null;
  /** ID de l'équipe parente */
  teamId: string;
  /** ID du workspace (pour revalidation) */
  workspaceId: string;
  /** Callback après succès (rafraîchir la liste) */
  onSuccess: () => void;
}

/**
 * Dialogue unique pour la création et la modification d'un projet.
 * Utilise CrudFormDialog pour la modal et ProjectForm pour le formulaire.
 */
export default function ProjectDialog({
  mode,
  open,
  onOpenChange,
  project,
  teamId,
  workspaceId,
  onSuccess,
}: ProjectDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const title = mode === "create" ? "Créer un projet" : "Modifier le projet";

  // Valeurs par défaut du formulaire (pré-remplies en mode édition)
  const defaultValues =
    mode === "edit" && project ? projectMapper.toForm(project) : undefined;

  // Gestionnaire de soumission du formulaire
  const handleSubmit = async (data: CreateProjectInput) => {
    setIsLoading(true);

    try {
      let result;

      if (mode === "create") {
        result = await createProjectAction(teamId, workspaceId, data);
      } else {
        if (!project) {
          toast.error("Projet manquant pour la modification");
          setIsLoading(false);
          return;
        }
        result = await updateProjectAction(
          project.id,
          teamId,
          workspaceId,
          data,
        );
      }

      if (result.success) {
        toast.success(
          mode === "create"
            ? "Projet créé avec succès"
            : "Projet mis à jour avec succès",
        );
        onOpenChange(false);
        onSuccess();
      } else {
        toast.error(result.error || "Une erreur est survenue");
      }
    } catch (error) {
      console.error("Erreur lors de la soumission:", error);
      toast.error("Erreur inattendue, veuillez réessayer");
    } finally {
      setIsLoading(false);
    }
  };

  // Wrapper pour l'acceptation du type 'unknown' par CrudFormDialog
  const onSubmitWrapper = async (data: unknown) => {
    await handleSubmit(data as CreateProjectInput);
  };

  return (
    <CrudFormDialog
      open={open}
      title={title}
      loading={isLoading}
      onClose={() => onOpenChange(false)}
      onSubmit={onSubmitWrapper}
    >
      <ProjectForm
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        loading={isLoading}
        mode={mode}
      />
    </CrudFormDialog>
  );
}

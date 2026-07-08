// features/epic/components/EpicDialog.tsx

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CrudFormDialog } from "@/components/crud/CrudFormDialog";
import EpicForm from "@/components/epic/EpicForm";
import { createEpicAction } from "@/actions/epic/createEpic";
import { updateEpicAction } from "@/actions/epic/updateEpic";
import { epicMapper } from "@/features/epic/epic.mapper";
import type { Epic } from "@/features/epic/epic.types";
import type { CreateEpicInput } from "@/lib/validation/epic";

interface EpicDialogProps {
  /** Mode : 'create' ou 'edit' */
  mode: "create" | "edit";
  /** Contrôle l'ouverture/fermeture du dialogue */
  open: boolean;
  /** Callback pour changer l'état d'ouverture */
  onOpenChange: (open: boolean) => void;
  /** L'epic à éditer (uniquement en mode 'edit') */
  epic?: Epic | null;
  /** ID du projet parent */
  projectId: string;
  /** ID du workspace (pour revalidation) */
  workspaceId: string;
  /** ID de l'équipe (pour revalidation) */
  teamId: string;
  /** Callback après succès (rafraîchir la liste) */
  onSuccess: () => void;
}

/**
 * Dialogue unique pour la création et la modification d'un epic.
 * Utilise CrudFormDialog pour la modal et EpicForm pour le formulaire.
 */
export default function EpicDialog({
  mode,
  open,
  onOpenChange,
  epic,
  projectId,
  workspaceId,
  teamId,
  onSuccess,
}: EpicDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const title = mode === "create" ? "Créer un epic" : "Modifier l'epic";

  // Valeurs par défaut du formulaire (pré-remplies en mode édition)
  const defaultValues =
    mode === "edit" && epic ? epicMapper.toForm(epic) : undefined;

  // Gestionnaire de soumission du formulaire
  const handleSubmit = async (data: CreateEpicInput) => {
    setIsLoading(true);

    try {
      let result;

      if (mode === "create") {
        result = await createEpicAction(projectId, workspaceId, teamId, data);
      } else {
        if (!epic) {
          toast.error("Epic manquant pour la modification");
          setIsLoading(false);
          return;
        }
        result = await updateEpicAction(
          epic.id,
          projectId,
          workspaceId,
          teamId,
          data,
        );
      }

      if (result.success) {
        toast.success(
          mode === "create"
            ? "Epic créé avec succès"
            : "Epic mis à jour avec succès",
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
    await handleSubmit(data as CreateEpicInput);
  };

  return (
    <CrudFormDialog
      open={open}
      title={title}
      loading={isLoading}
      onClose={() => onOpenChange(false)}
      onSubmit={onSubmitWrapper}
    >
      <EpicForm
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        loading={isLoading}
        mode={mode}
      />
    </CrudFormDialog>
  );
}

//

/*
path: "components/workSpace/WorkspaceDialog.tsx",
    displayOrder: 6,
    role: "Dialogue unique de création ET de modification d'un workspace",
    responsibilities: [
      "Gérer l'ouverture et la fermeture du dialogue",
      "Afficher WorkspaceForm avec les bonnes valeurs par défaut selon le mode",
      "En mode 'create' : formulaire vide, appelle createWorkspaceAction",
      "En mode 'edit' : pré-remplir via workspace.mapper.toForm(workspace), appelle updateWorkspaceAction",
      "Afficher les notifications de succès ou d'erreur (useToast)",
      "Appeler onSuccess() pour rafraîchir le store après validation",
    ],
    fonctionnement:
      "Composant contrôlé unique (remplace l'ancien WorkspaceCreateDialog, supprimé). Le choix create/update se fait uniquement sur la prop `mode`, jamais par duplication de composant.",
    useby: ["features/workspace/components/WorkspacePage.tsx"],
    props: [
      "mode: 'create' | 'edit'",
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "workspace?: Workspace | null  // requis si mode='edit'",
      "onSuccess: () => void",
    ],
    imports: [
      "CrudFormDialog",
      "WorkspaceForm",
      "createWorkspaceAction",
      "updateWorkspaceAction",
      "workspace.mapper (toForm)",
      "useToast",
    ],
    sideEffects: [],
    status: "a_creer",
    type: "component",

*/
// components/workSpace/WorkspaceDialog.tsx

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CrudFormDialog } from "@/components/crud/CrudFormDialog";
import WorkspaceForm from "@/components/workSpace/WorkspaceForm";
import { createWorkspaceAction } from "@/actions/workspace/createWorkspace";
import { updateWorkspaceAction } from "@/actions/workspace/updateWorkspace";
import { workspaceMapper } from "@/features/workspace/workspace.mapper";
import type { Workspace } from "@/features/workspace/workspace.types";
import type { WorkspaceFormValues } from "@/features/workspace/workspace.types";

interface WorkspaceDialogProps {
  mode: "create" | "edit";
  open: boolean;
  onOpenChange: (open: boolean) => void;
  workspace?: Workspace | null;
  onSuccess?: () => void;
}

export function WorkspaceDialog({
  mode,
  open,
  onOpenChange,
  workspace,
  onSuccess,
}: WorkspaceDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const title =
    mode === "create" ? "Créer un workspace" : "Modifier le workspace";

  const defaultValues =
    mode === "edit" && workspace
      ? workspaceMapper.toForm(workspace)
      : undefined;

  // Gestionnaire de soumission du formulaire (type exact pour WorkspaceForm)
  const handleSubmit = async (data: WorkspaceFormValues) => {
    setIsLoading(true);

    try {
      let result;
      if (mode === "create") {
        result = await createWorkspaceAction(data);
      } else {
        if (!workspace) {
          toast.error("Workspace manquant pour la modification");
          setIsLoading(false);
          return;
        }
        result = await updateWorkspaceAction(workspace.id, data);
      }

      if (result.success) {
        toast.success(
          mode === "create"
            ? "Workspace créé avec succès"
            : "Workspace mis à jour avec succès",
        );
        onOpenChange(false);
        onSuccess?.();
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
    await handleSubmit(data as WorkspaceFormValues);
  };

  return (
    <CrudFormDialog
      open={open}
      title={title}
      loading={isLoading}
      onClose={() => onOpenChange(false)}
      onSubmit={onSubmitWrapper}
    >
      <WorkspaceForm
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        loading={isLoading}
      />
    </CrudFormDialog>
  );
}

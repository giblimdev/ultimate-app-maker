//

/*
path: "features/user-story/components/UserStoryDialog.tsx",
    displayOrder: 8,
    role: "Dialogue unique de création ET de modification (utilise CrudFormDialog)",
    responsibilities: [
      "Gérer l'ouverture/fermeture",
      "Afficher UserStoryForm avec les bonnes valeurs",
      "En mode 'create' : appelle createUserStoryAction",
      "En mode 'edit' : pré‑remplit via userStoryMapper.toForm(userStory), appelle updateUserStoryAction",
      "Afficher les notifications (toast)",
      "Appeler onSuccess() pour rafraîchir le store",
*/
"use client";

import { toast } from "sonner";
import { CrudFormDialog } from "@/components/crud/CrudFormDialog";
import UserStoryForm from "@/components/userStory/UserStoryForm";
import { createUserStoryAction } from "@/actions/userStory/createUserStory";
import { updateUserStoryAction } from "@/actions/userStory/updateUserStory";
import { userStoryMapper } from "@/features/user-story/user-story.mapper";
import type {
  UserStory,
  UserStoryFormValues,
} from "@/features/user-story/user-story.types";

interface UserStoryDialogProps {
  mode: "create" | "edit";
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userStory?: UserStory | null;
  projectId: string;
  workspaceId: string;
  teamId: string;
  epicId?: string; // optionnel, pour lier la user story à un epic à la création
  onSuccess: () => void;
}

export default function UserStoryDialog({
  mode,
  open,
  onOpenChange,
  userStory,
  projectId,
  workspaceId,
  teamId,
  epicId,
  onSuccess,
}: UserStoryDialogProps) {
  const handleSubmit = async (data: unknown) => {
    const formData = data as UserStoryFormValues;

    try {
      if (mode === "create") {
        const result = await createUserStoryAction({
          projectId,
          workspaceId,
          teamId,
          epicId,
          data: formData,
        });
        if (!result.success) throw new Error(result.error);
        toast.success(`User story "${formData.name}" créée avec succès`);
      } else {
        if (!userStory) return;
        const result = await updateUserStoryAction({
          id: userStory.id,
          projectId,
          workspaceId,
          teamId,
          data: formData,
        });
        if (!result.success) throw new Error(result.error);
        toast.success(`User story "${formData.name}" mise à jour`);
      }
      onSuccess();
      onOpenChange(false);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Une erreur est survenue",
      );
    }
  };

  const defaultValues = userStory
    ? userStoryMapper.toForm(userStory)
    : undefined;

  return (
    <CrudFormDialog
      open={open}
      title={
        mode === "create" ? "Créer une user story" : "Modifier une user story"
      }
      loading={false}
      onClose={() => onOpenChange(false)}
      onSubmit={handleSubmit}
    >
      <UserStoryForm
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        loading={false}
      />
    </CrudFormDialog>
  );
}

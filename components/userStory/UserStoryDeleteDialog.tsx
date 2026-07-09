//

/*
 path: "features/user-story/components/UserStoryDeleteDialog.tsx",
    displayOrder: 9,
    role: "Confirmation de suppression (utilise ConfirmDialog)",
    responsibilities: [
      "Afficher un message avec le nom de la user story ciblée",
      "Appeler deleteUserStoryAction",
      "Afficher les notifications",
    ],
    fonctionnement: "Utilise ConfirmDialog.",
    useby: ["features/user-story/components/UserStoryPage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "userStory: UserStory | null",
      "projectId: string",
      "workspaceId: string",
      "teamId: string",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog", "deleteUserStoryAction", "useToast"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
  },
*/
"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/dialog/ConfirmDialog";
import { deleteUserStoryAction } from "@/actions/userStory/deleteUserStory";
import type { UserStory } from "@/features/user-story/user-story.types";

interface UserStoryDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userStory: UserStory | null;
  projectId: string;
  workspaceId: string;
  teamId: string;
  onSuccess: () => void;
}

export default function UserStoryDeleteDialog({
  open,
  onOpenChange,
  userStory,
  projectId,
  workspaceId,
  teamId,
  onSuccess,
}: UserStoryDeleteDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    if (!userStory) return;
    setIsLoading(true);

    try {
      const result = await deleteUserStoryAction({
        id: userStory.id,
        projectId,
        workspaceId,
        teamId,
      });

      if (result.success) {
        toast.success(`User story "${userStory.name}" supprimée avec succès`);
        onSuccess();
        onOpenChange(false);
      } else {
        toast.error(result.error || "Une erreur est survenue");
      }
    } catch (error) {
      console.error("Erreur lors de la suppression de la user story:", error);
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
      title="Supprimer cette user story ?"
      description={
        userStory
          ? `Êtes-vous sûr de vouloir supprimer la user story "${userStory.name}" ? Cette action est irréversible.`
          : "Êtes-vous sûr de vouloir supprimer cette user story ?"
      }
      confirmLabel="Supprimer"
      loading={isLoading}
    />
  );
}

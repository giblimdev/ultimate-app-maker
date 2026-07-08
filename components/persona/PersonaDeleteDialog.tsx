//

/*

 path: "components/persona/PersonaDeleteDialog.tsx",
    displayOrder: 7,
    role: "Confirmation de suppression (utilise ConfirmDialog)",
    responsibilities: [
      "Afficher un message avec le nom du persona ciblé",
      "Appeler deletePersonaAction",
      "Afficher les notifications",
    ],
    fonctionnement: "Utilise ConfirmDialog.",
    useby: ["features/persona/components/PersonaPage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "persona: Persona | null",
      "projectId: string",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog", "deletePersonaAction", "useToast"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",


*/

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/dialog/ConfirmDialog";
import { deletePersonaAction } from "@/actions/persona/deletePersona";
import type { Persona } from "@/features/persona/persona.types";

interface PersonaDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  persona: Persona | null;
  projectId: string;
  teamId: string;
  workspaceId: string;
  onSuccess: () => void;
}

export default function PersonaDeleteDialog({
  open,
  onOpenChange,
  persona,
  projectId,
  teamId,
  workspaceId,
  onSuccess,
}: PersonaDeleteDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    if (!persona) return;
    setIsLoading(true);

    try {
      const result = await deletePersonaAction({
        id: persona.id,
        projectId,
        teamId,
        workspaceId,
      });

      if (result.success) {
        toast.success(`Persona "${persona.name}" supprimé avec succès`);
        onOpenChange(false);
        onSuccess();
      } else {
        toast.error(result.error || "Une erreur est survenue");
      }
    } catch (error) {
      console.error("Erreur lors de la suppression du persona:", error);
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
      title="Supprimer le persona"
      description={`Êtes-vous sûr de vouloir supprimer le persona "${persona?.name}" ? Cette action est irréversible.`}
      confirmLabel="Supprimer"
      loading={isLoading}
    />
  );
}

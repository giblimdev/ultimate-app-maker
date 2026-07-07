////components/team/TeamDeleteDialog.tsx

/*
path: "//components/team/TeamDeleteDialog.tsx",
    displayOrder: 7,
    role: "Confirmation de suppression (utilise ConfirmDialog)",
    responsibilities: [
      "Afficher un message avec le nom de l'équipe ciblée",
      "Appeler deleteTeamAction au clic sur Confirmer",
      "Afficher les notifications",
    ],
    fonctionnement: "Utilise ConfirmDialog (existant).",
    useby: ["features/team/components/TeamPage.tsx"],
    props: [
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "team: Team | null",
      "workspaceId: string",
      "onSuccess: () => void",
    ],
    imports: ["ConfirmDialog (existant)", "deleteTeamAction", "useToast"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "ConfirmDialog est 100% générique et ignore ce qu'est une Team. TeamDeleteDialog est le seul endroit qui sait quel texte afficher (nom de l'équipe) et quelle action appeler (deleteTeamAction avec id + workspaceId).",
    type: "component",
    why: "Encapsuler la logique de confirmation et d'appel à l'action de suppression. Réutilisable si on veut supprimer depuis un autre endroit (ex: menu contextuel).",
    dependsOn: ["ConfirmDialog", "deleteTeamAction"],
    testStrategy:
      "Tester l'affichage du message, la confirmation, l'annulation, et l'appel à onSuccess.",
 
*/
//components/team/TeamDeleteDialog.tsx

"use client"; // features/team/components/TeamDeleteDialog.tsx

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/dialog/ConfirmDialog";
import { deleteTeamAction } from "@/actions/team/deleteTeam";
import type { Team } from "@/features/team/team.types";

interface TeamDeleteDialogProps {
  /** Contrôle l'ouverture/fermeture du dialogue */
  open: boolean;
  /** Callback pour changer l'état d'ouverture */
  onOpenChange: (open: boolean) => void;
  /** L'équipe à supprimer */
  team: Team | null;
  /** ID du workspace parent (pour revalidation) */
  workspaceId: string;
  /** Callback après suppression réussie */
  onSuccess: () => void;
}

/**
 * Dialogue de confirmation de suppression d'une équipe.
 * Utilise le composant générique ConfirmDialog.
 * Affiche le nom de l'équipe dans le message.
 */
export default function TeamDeleteDialog({
  open,
  onOpenChange,
  team,
  workspaceId,
  onSuccess,
}: TeamDeleteDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    if (!team) return;
    setIsLoading(true);

    try {
      const result = await deleteTeamAction(team.id, workspaceId);

      if (result.success) {
        toast.success(`Équipe "${team.name}" supprimée avec succès`);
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
      title="Supprimer l'équipe"
      description={
        `Êtes-vous sûr de vouloir supprimer l'équipe "${team?.name}" ?\n\n` +
        "Les équipes enfants seront détachées (elles n'auront plus de parent)."
      }
      confirmLabel="Supprimer"
      loading={isLoading}
    />
  );
}

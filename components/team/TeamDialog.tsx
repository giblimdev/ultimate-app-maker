//

/*
 path: "features/team/components/TeamDialog.tsx",
    displayOrder: 6,
    role: "Dialogue unique de création ET de modification (utilise CrudFormDialog)",
    responsibilities: [
      "Gérer l'ouverture/fermeture",
      "Afficher TeamForm avec les bonnes valeurs",
      "En mode 'create' : appelle createTeamAction",
      "En mode 'edit' : pré‑remplit via team.mapper.toForm(team), appelle updateTeamAction",
      "Afficher les notifications (useToast)",
      "Appeler onSuccess() pour rafraîchir le store",
    ],
    fonctionnement:
      "Wrapper de CrudFormDialog (existant). Le choix create/update se fait par la prop `mode`.",
    useby: ["features/team/components/TeamPage.tsx"],
    props: [
      "mode: 'create' | 'edit'",
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "team?: Team | null",
      "workspaceId: string",
      "teams: Team[]",
      "onSuccess: () => void",
    ],
    imports: [
      "CrudFormDialog (existant)",
      "TeamForm",
      "createTeamAction",
      "updateTeamAction",
      "team.mapper (toForm)",
      "useToast",
    ],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "CrudFormDialog est déjà développé. Ce composant n'est qu'un orchestreur : la conversion réelle DTO ↔ Prisma se fait dans team.mapper (toForm côté lecture, fromForm côté écriture, appelé par les Server Actions).",
    type: "component",
    why: "Centraliser la logique de création/édition dans un seul dialogue. Évite de dupliquer le code pour create et edit.",
    dependsOn: [
      "CrudFormDialog",
      "TeamForm",
      "createTeamAction",
      "updateTeamAction",
      "team.mapper",
    ],
    testStrategy:
      "Tester l'ouverture/fermeture, la soumission du formulaire, l'affichage des toasts, et l'appel à onSuccess.",
  
*/
// features/team/components/TeamDialog.tsx

// features/team/components/TeamDialog.tsx

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CrudFormDialog } from "@/components/crud/CrudFormDialog";
import TeamForm from "@/components/team/TeamForm";
import { createTeamAction } from "@/actions/team/createTeam";
import { updateTeamAction } from "@/actions/team/updateTeam";
import { teamMapper } from "@/features/team/team.mapper";
import type { Team } from "@/features/team/team.types";
import type { CreateTeamSchemaType } from "@/lib/validation/team";

interface TeamDialogProps {
  /** Mode : 'create' ou 'edit' */
  mode: "create" | "edit";
  /** Contrôle l'ouverture/fermeture du dialogue */
  open: boolean;
  /** Callback pour changer l'état d'ouverture */
  onOpenChange: (open: boolean) => void;
  /** L'équipe à éditer (uniquement en mode 'edit') */
  team?: Team | null;
  /** ID du workspace parent */
  workspaceId: string;
  /** Liste complète des équipes (pour le sélecteur parent) */
  teams: Team[];
  /** Callback appelé après succès (rafraîchir la liste) */
  onSuccess: () => void;
}

/**
 * Dialogue unique pour la création et la modification d'une équipe.
 * Utilise CrudFormDialog pour la modal et TeamForm pour le formulaire.
 */
export default function TeamDialog({
  mode,
  open,
  onOpenChange,
  team,
  workspaceId,
  teams,
  onSuccess,
}: TeamDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const title = mode === "create" ? "Créer une équipe" : "Modifier l'équipe";

  const defaultValues =
    mode === "edit" && team ? teamMapper.toForm(team) : undefined;

  // ID à exclure du sélecteur parent (en mode edit, on exclut l'équipe elle-même)
  const excludeId = mode === "edit" ? team?.id : undefined;

  // Gestionnaire de soumission du formulaire
  const handleSubmit = async (data: CreateTeamSchemaType) => {
    setIsLoading(true);

    try {
      let result;

      if (mode === "create") {
        result = await createTeamAction(workspaceId, data);
      } else {
        if (!team) {
          toast.error("Équipe manquante pour la modification");
          setIsLoading(false);
          return;
        }
        result = await updateTeamAction(team.id, workspaceId, data);
      }

      if (result.success) {
        toast.success(
          mode === "create"
            ? "Équipe créée avec succès"
            : "Équipe mise à jour avec succès",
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
    await handleSubmit(data as CreateTeamSchemaType);
  };

  return (
    <CrudFormDialog
      open={open}
      title={title}
      loading={isLoading}
      onClose={() => onOpenChange(false)}
      onSubmit={onSubmitWrapper}
    >
      <TeamForm
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        loading={isLoading}
        teams={teams}
        excludeId={excludeId}
      />
    </CrudFormDialog>
  );
}

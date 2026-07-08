"use client";

import { toast } from "sonner";
import { CrudFormDialog } from "@/components/crud/CrudFormDialog";
import PersonaForm from "./PersonaForm";
import { createPersonaAction } from "@/actions/persona/createPersona";
import { updatePersonaAction } from "@/actions/persona/updatePersona";
import { personaMapper } from "@/features/persona/persona.mapper";
import type {
  Persona,
  PersonaFormValues,
} from "@/features/persona/persona.types";

interface PersonaDialogProps {
  mode: "create" | "edit";
  open: boolean;
  onOpenChange: (open: boolean) => void;
  persona?: Persona | null;
  projectId: string;
  teamId: string;
  workspaceId: string;
  onSuccess: () => void;
}

export default function PersonaDialog({
  mode,
  open,
  onOpenChange,
  persona,
  projectId,
  teamId,
  workspaceId,
  onSuccess,
}: PersonaDialogProps) {
  // 👇 Respecte la signature attendue par CrudFormDialog : (data: unknown) => void
  const handleSubmit = async (data: unknown) => {
    const formData = data as PersonaFormValues;

    try {
      if (mode === "create") {
        const result = await createPersonaAction({
          projectId,
          teamId,
          workspaceId,
          data: formData,
        });
        if (!result.success) throw new Error(result.error);
        toast.success(`Persona "${formData.name}" créé avec succès`);
      } else {
        if (!persona) return;
        const result = await updatePersonaAction({
          id: persona.id,
          projectId,
          teamId,
          workspaceId,
          data: formData,
        });
        if (!result.success) throw new Error(result.error);
        toast.success(`Persona "${formData.name}" mis à jour`);
      }
      onSuccess();
      onOpenChange(false);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Une erreur est survenue",
      );
    }
  };

  const defaultValues = persona ? personaMapper.toForm(persona) : undefined;

  return (
    <CrudFormDialog
      open={open}
      title={mode === "create" ? "Créer un persona" : "Modifier un persona"}
      loading={false}
      onClose={() => onOpenChange(false)}
      onSubmit={handleSubmit}
    >
      <PersonaForm
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        loading={false}
      />
    </CrudFormDialog>
  );
}

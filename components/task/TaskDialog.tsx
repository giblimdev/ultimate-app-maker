//

/*

 path: "components/task/TaskDialog.tsx",
    displayOrder: 6,
    role: "Dialogue unique de création ET de modification d'une tâche",
    responsibilities: [
      "Gérer l'ouverture et la fermeture du dialogue",
      "Afficher TaskForm avec les bonnes valeurs par défaut",
      "En mode 'create' : formulaire vide, appelle createTaskAction",
      "En mode 'edit' : pré-remplir via task.mapper.toForm(task), appelle updateTaskAction",
      "Afficher les notifications de succès ou d'erreur (useToast)",
      "Appeler onSuccess() pour rafraîchir le store",
    ],
    fonctionnement: "Composant contrôlé unique. Utilise CrudFormDialog.",
    useby: ["components/task/TaskPage.tsx"],
    props: [
      "mode: 'create' | 'edit'",
      "open: boolean",
      "onOpenChange: (open: boolean) => void",
      "task?: Task | null",
      "onSuccess: () => void",
      "userStories: UserStory[]",
      "users: User[]",
    ],
    imports: [
      "CrudFormDialog",
      "TaskForm",
      "createTaskAction",
      "updateTaskAction",
      "task.mapper (toForm)",
      "useToast",
    ],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component", 
*/
// components/task/TaskDialog.tsx
"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import TaskForm from "./TaskForm";
import { createTaskAction } from "@/actions/task/createTask";
import { updateTaskAction } from "@/actions/task/updateTask";
import { toForm } from "@/features/task/task.mapper";
import type { TaskFormValues } from "@/features/task/task.types";
import type { UserStory, User } from "@/lib/generated/prisma/client";
import type { Task } from "@/features/task/task.types";

interface TaskDialogProps {
  mode: "create" | "edit";
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task?: Task | null;
  onSuccess: () => void;
  userStories: UserStory[];
  users: User[];
}

/**
 * Dialogue unique pour la création ou la modification d'une tâche.
 * Utilise le formulaire TaskForm et gère l'appel aux actions serveur.
 */
export default function TaskDialog({
  mode,
  open,
  onOpenChange,
  task,
  onSuccess,
  userStories,
  users,
}: TaskDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  // Préparer les valeurs par défaut du formulaire
  const defaultValues: Partial<TaskFormValues> =
    mode === "edit" && task ? toForm(task) : {};

  const handleSubmit = async (data: TaskFormValues) => {
    setIsLoading(true);
    try {
      let result;
      if (mode === "create") {
        result = await createTaskAction(data);
      } else {
        if (!task) {
          toast.error("Tâche introuvable pour la modification");
          return;
        }
        result = await updateTaskAction(task.id, data);
      }

      if (result.success) {
        toast.success(
          mode === "create"
            ? `Tâche "${data.title}" créée avec succès`
            : `Tâche "${data.title}" mise à jour avec succès`,
        );
        onOpenChange(false);
        onSuccess();
      } else {
        toast.error(result.error || "Une erreur est survenue");
      }
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
      toast.error("Erreur inattendue, veuillez réessayer");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Créer une tâche" : "Modifier la tâche"}
          </DialogTitle>
        </DialogHeader>
        <TaskForm
          defaultValues={defaultValues}
          onSubmit={handleSubmit}
          loading={isLoading}
          userStories={userStories}
          users={users}
        />
      </DialogContent>
    </Dialog>
  );
}

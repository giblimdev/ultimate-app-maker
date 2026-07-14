///

/*
 path: "components/task/TaskHeader.tsx",
    displayOrder: 3,
    role: "En-tête informatif",
    responsibilities: ["Afficher le titre, la description et le compteur"],
    fonctionnement: "Composant UI pur, sans état.",
    useby: ["components/task/TaskPage.tsx"],
    props: ["count: number", "userStoryName?: string"],
    imports: ["ListTodo (lucide-react)"],
    exports: [""],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",

*/
// components/task/TaskHeader.tsx
import { ListTodo } from "lucide-react";

interface TaskHeaderProps {
  /** Nombre total de tâches */
  count: number;
  /** Nom de la user story filtrée (optionnel) */
  userStoryName?: string;
}

/**
 * En-tête informatif de la page des tâches.
 * Affiche le titre, une description et le compteur.
 */
export default function TaskHeader({ count, userStoryName }: TaskHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3">
        <ListTodo className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold">Tâches</h1>
        <span className="text-sm text-muted-foreground">
          ({count} {count > 1 ? "tâches" : "tâche"})
        </span>
        {userStoryName && (
          <span className="text-sm text-muted-foreground ml-2">
            — {userStoryName}
          </span>
        )}
      </div>
      <p className="text-sm text-muted-foreground mt-1 ml-9">
        {userStoryName
          ? `Liste des tâches liées à l'user story "${userStoryName}"`
          : "Liste de toutes vos tâches"}
      </p>
    </div>
  );
}

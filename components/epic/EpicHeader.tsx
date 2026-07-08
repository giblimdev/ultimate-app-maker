// features/epic/components/EpicHeader.tsx

import { ListTodo } from "lucide-react";

interface EpicHeaderProps {
  /** Nombre d'epics */
  count: number;
  /** Nom du projet (optionnel) */
  projectName?: string;
}

/**
 * En-tête informatif pour la page des epics.
 * Affiche le titre, le compteur et éventuellement le nom du projet.
 */
export default function EpicHeader({ count, projectName }: EpicHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <ListTodo className="h-6 w-6 text-muted-foreground" />
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Epics
          {projectName && (
            <span className="ml-2 text-base font-normal text-muted-foreground">
              · {projectName}
            </span>
          )}
        </h1>
        <p className="text-sm text-muted-foreground">
          {count === 0 ? "Aucun epic" : `${count} epic${count > 1 ? "s" : ""}`}
        </p>
      </div>
    </div>
  );
}

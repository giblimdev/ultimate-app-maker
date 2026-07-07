//

/*
path: "components/project/ProjectHeader.tsx",
    displayOrder: 3,
    role: "En‑tête informatif",
    responsibilities: [
      "Afficher le titre, le compteur et éventuellement le nom de l'équipe",
    ],
    fonctionnement: "Composant UI pur.",
    useby: ["features/project/components/ProjectPage.tsx"],
    props: ["count: number", "teamName?: string"],
    imports: ["FolderKanban (lucide-react)"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",


    */
// components/project/ProjectHeader.tsx

import { FolderKanban } from "lucide-react";

interface ProjectHeaderProps {
  /** Nombre de projets */
  count: number;
  /** Nom de l'équipe (optionnel) */
  teamName?: string;
}

/**
 * En-tête informatif pour la page des projets.
 * Affiche le titre, le compteur et éventuellement le nom de l'équipe.
 */
export default function ProjectHeader({ count, teamName }: ProjectHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <FolderKanban className="h-6 w-6 text-muted-foreground" />
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Projets
          {teamName && (
            <span className="ml-2 text-base font-normal text-muted-foreground">
              · {teamName}
            </span>
          )}
        </h1>
        <p className="text-sm text-muted-foreground">
          {count === 0
            ? "Aucun projet"
            : `${count} projet${count > 1 ? "s" : ""}`}
        </p>
      </div>
    </div>
  );
}

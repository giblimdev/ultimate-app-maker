//

/*
 path: "features/team/components/TeamHeader.tsx",
    displayOrder: 3,
    role: "En‑tête informatif",
    responsibilities: [
      "Afficher le titre, la description (optionnelle) et le compteur",
    ],
    fonctionnement: "Composant UI pur, sans état.",
    useby: ["features/team/components/TeamPage.tsx"],
    props: ["count: number", "workspaceName?: string"],
    imports: ["Users (lucide-react)"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",
*/
// features/team/components/TeamHeader.tsx

import { Users } from "lucide-react";

interface TeamHeaderProps {
  /** Nombre d'équipes */
  count: number;
  /** Nom du workspace (optionnel) */
  workspaceName?: string;
}

/**
 * En-tête informatif pour la page des équipes.
 * Affiche le titre, le compteur et éventuellement le nom du workspace.
 */
export default function TeamHeader({ count, workspaceName }: TeamHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <Users className="h-6 w-6 text-muted-foreground" />
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Équipes
          {workspaceName && (
            <span className="ml-2 text-base font-normal text-muted-foreground">
              · {workspaceName}
            </span>
          )}
        </h1>
        <p className="text-sm text-muted-foreground">
          {count === 0
            ? "Aucune équipe"
            : `${count} équipe${count > 1 ? "s" : ""}`}
        </p>
      </div>
    </div>
  );
}

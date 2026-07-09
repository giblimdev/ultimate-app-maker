//

/*

 path: "features/user-story/components/UserStoryHeader.tsx",
    displayOrder: 5,
    role: "En‑tête informatif",
    responsibilities: [
      "Afficher le titre, le compteur et éventuellement le nom du projet ou de l'epic",
    ],
    fonctionnement: "Composant UI pur.",
    useby: ["features/user-story/components/UserStoryPage.tsx"],
    props: ["count: number", "projectName?: string", "epicName?: string"],
    imports: ["ClipboardList (lucide-react)"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "component",


*/
import { ClipboardList } from "lucide-react";

interface UserStoryHeaderProps {
  /** Nombre total de user stories (ou nombre filtré) */
  count: number;
  /** Nom du projet parent (optionnel) */
  projectName?: string;
  /** Nom de l'epic parent (optionnel) */
  epicName?: string;
}

/**
 * En-tête informatif pour la page des user stories.
 * Affiche le titre, le compteur et éventuellement le nom du projet ou de l'epic.
 * Composant UI pur.
 */
export default function UserStoryHeader({
  count,
  projectName,
  epicName,
}: UserStoryHeaderProps) {
  // Construire le contexte affiché (projet ou epic)
  let context = "";
  if (epicName) {
    context = ` · ${epicName}`;
  } else if (projectName) {
    context = ` · ${projectName}`;
  }

  return (
    <div className="flex items-center gap-2">
      <ClipboardList className="h-5 w-5 text-muted-foreground" />
      <h1 className="text-2xl font-bold">User Stories</h1>
      <span className="text-sm text-muted-foreground">
        ({count} {count > 1 ? "éléments" : "élément"}){context}
      </span>
    </div>
  );
}

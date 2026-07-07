// components/crud/CrudLoading.tsx

/*

path: "components/crud/CrudLoading.tsx",
    displayOrder: 29,
    role: "Skeleton de chargement",
    responsibilities: ["Afficher un nombre de lignes en skeleton"],
    fonctionnement: "Utilise Skeleton (shadcn/ui). Reçoit rows en props.",
    useby: ["components/crud/CrudTable.tsx"],
    props: ["rows?: number"],
    imports: ["Skeleton"],
    exports: [""],

    sideEffects: [],
    status: "a_creer",
    type: "generic",

*/
// components/crud/CrudLoading.tsx

import { Skeleton } from "@/components/ui/skeleton";

interface CrudLoadingProps {
  /** Nombre de lignes skeleton à afficher (défaut : 5) */
  rows?: number;
}

/**
 * Composant de squelette de chargement pour les tableaux CRUD.
 * Affiche un nombre configurable de lignes avec des barres de chargement
 * simulant des cellules de tableau.
 * Utilisé par CrudTable pendant le chargement des données.
 */
export function CrudLoading({ rows = 5 }: CrudLoadingProps) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex items-center gap-4">
          <Skeleton className="h-6 w-6" />{" "}
          {/* Éventuel indicateur de sélection */}
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-28 ml-auto" />
        </div>
      ))}
    </div>
  );
}

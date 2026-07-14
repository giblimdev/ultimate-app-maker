//

/*
 path: "features/project/project.constants.ts",
    displayOrder: 19,
    role: "Constantes du module",
    responsibilities: [
      "DEFAULT_VIEW = 'table'",
      "DEFAULT_SORT = 'displayOrder'",
    ],
    fonctionnement: "Exporte des valeurs statiques.",
    useby: ["features/project/components/ProjectPage.tsx", "stores/projectStore.ts"],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: ["DEFAULT_VIEW", "DEFAULT_SORT"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "constants", 


*/
// features/project/project.constants.ts

/** Vue par défaut pour l'affichage des projets */
export const DEFAULT_VIEW = "table" as const;

/** Tri par défaut pour la liste des projets (par ordre d'affichage) */
export const DEFAULT_SORT = "displayOrder" as const;

/** Nombre d'éléments par défaut par page (si pagination future) */
export const DEFAULT_PAGE_SIZE = 20;

/** Statuts disponibles pour un projet */
export const PROJECT_STATUSES = [
  { value: "DRAFT", label: "Brouillon" },
  { value: "IN_PROGRESS", label: "En cours" },
  { value: "COMPLETED", label: "Terminé" },
  { value: "ARCHIVED", label: "Archivé" },
] as const;

/** Couleurs associées aux statuts (pour les badges) */
export const PROJECT_STATUS_COLORS = {
  DRAFT: "secondary",
  IN_PROGRESS: "default",
  COMPLETED: "success",
  ARCHIVED: "destructive",
} as const;

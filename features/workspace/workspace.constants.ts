//@/features/workspace/workspace.constants.ts

/*
 path: "features/workspace/workspace.constants.ts",
    displayOrder: 19,
    role: "Constantes du module",
    responsibilities: [
      "DEFAULT_VIEW = 'table'",
      "DEFAULT_SORT = 'order'",
      "PAGE_SIZE = 20 (si pagination future)",
    ],
    fonctionnement:
      "Exporte des valeurs statiques réutilisées dans WorkspacePage et le store.",
    useby: [
      "features/workspace/components/WorkspacePage.tsx",
      "stores/workspaceStore.ts",
    ],
    props: ["Aucune"],
    imports: ["Aucun"],
    sideEffects: [],
    status: "a_creer",
    type: "validation",
*/
// features/workspace/workspace.constants.ts

/**
 * Constantes du module Workspace.
 * Valeurs statiques réutilisées dans plusieurs couches (UI, store, actions).
 */

export const DEFAULT_VIEW = "table" as const;
export const DEFAULT_SORT = "order" as const;
export const PAGE_SIZE = 20; // 20 éléments par page (pagination future)

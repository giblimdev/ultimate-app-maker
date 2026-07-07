//

/*


path: "features/team/team.constants.ts",
    displayOrder: 19,
    role: "Constantes du module",
    responsibilities: [
      "DEFAULT_VIEW = 'table'",
      "DEFAULT_SORT = 'displayOrder'",
    ],
    fonctionnement: "Exporte des valeurs statiques.",
    useby: ["features/team/components/TeamPage.tsx", "stores/teamStore.ts"],
    props: ["Aucune"],
    imports: ["Aucun"],
    exports: ["DEFAULT_VIEW", "DEFAULT_SORT"],
    sideEffects: [],
    status: "to-dev",
    note: "",
    type: "constants",

    */
// features/team/team.constants.ts

/** Vue par défaut pour l'affichage des équipes */
export const DEFAULT_VIEW = "table" as const;

/** Tri par défaut pour la liste des équipes (par ordre d'affichage) */
export const DEFAULT_SORT = "displayOrder" as const;

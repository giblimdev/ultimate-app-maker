//// components/crud/ViewSelector.tsx

/*
path: "components/crud/ViewSelector.tsx",
    displayOrder: 28,
    role: "Switch d'affichage (table / cards / kanban)",
    responsibilities: ["Afficher des boutons de toggle", "Appeler onChange"],
    fonctionnement: "Utilise ToggleGroup (shadcn/ui).",
    useby: ["components/crud/CrudToolbar.tsx"],
    props: [
      "value: 'table' | 'card' | 'kanban'",
      "onChange: (value: 'table' | 'card' | 'kanban') => void",
    ],
    imports: ["ToggleGroup", "LayoutGrid, List, Kanban (lucide-react)"],
    exports: [""],

    sideEffects: [],
    status: "a_creer",
    type: "generic",
  

*/
// components/crud/ViewSelector.tsx

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { LayoutGrid, List, Kanban } from "lucide-react";

export type ViewType = "table" | "card" | "kanban";

interface ViewSelectorProps {
  /** Vue actuellement sélectionnée */
  value: ViewType;
  /** Callback déclenché lors du changement de vue */
  onChange: (value: ViewType) => void;
}

/**
 * Sélecteur de vue (ToggleGroup) pour basculer entre les modes d'affichage :
 * - Tableau (LayoutGrid)
 * - Cartes (List)
 * - Kanban (Kanban)
 * Utilisé par CrudToolbar pour changer la présentation des données.
 */
export function ViewSelector({ value, onChange }: ViewSelectorProps) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      onValueChange={(val) => {
        if (val) onChange(val as ViewType);
      }}
      size="sm"
    >
      <ToggleGroupItem value="table" aria-label="Vue tableau">
        <LayoutGrid className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="card" aria-label="Vue cartes">
        <List className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="kanban" aria-label="Vue kanban">
        <Kanban className="h-4 w-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

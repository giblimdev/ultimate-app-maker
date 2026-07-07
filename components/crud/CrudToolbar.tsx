//

/* 

path: "components/crud/CrudToolbar.tsx",
    displayOrder: 20,
    role: "Barre d'outils générique",
    responsibilities: [
      "Recherche (SearchInput)",
      "Bouton Créer",
      "Changement de vue (ViewSelector)",
      "Refresh",
    ],
    fonctionnement:
      "Reçoit des callbacks. Ne connaît aucun modèle métier. UI pure. Utilisée directement par WorkspacePage (remplace l'ancien WorkspaceToolbar).",
    useby: ["features/workspace/components/WorkspacePage.tsx"],
    props: [
      "searchValue: string",
      "onSearch: (value: string) => void",
      "onCreate: () => void",
      "view: 'table' | 'card'",
      "onViewChange: (view: 'table' | 'card') => void",
      "onRefresh: () => void",
    ],
    imports: ["SearchInput", "ViewSelector", "Button"],
    exports: [""],

    sideEffects: [],
    status: "a_creer",
    type: "generic",

*/
// components/crud/CrudToolbar.tsx

import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/crud/SearchInput";
import { ViewSelector, ViewType } from "@/components/crud/ViewSelector";
import { RefreshCw } from "lucide-react";

interface CrudToolbarProps {
  /** Valeur actuelle de la recherche */
  searchValue: string;
  /** Callback appelé lors du changement de recherche (après debounce) */
  onSearch: (value: string) => void;
  /** Callback pour le bouton de création */
  onCreate: () => void;
  /** Vue actuellement sélectionnée */
  view: ViewType;
  /** Callback pour changer la vue */
  onViewChange: (view: ViewType) => void;
  /** Callback pour le bouton de rafraîchissement */
  onRefresh: () => void;
}

/**
 * Barre d'outils générique pour les interfaces CRUD.
 * - Recherche avec debounce (SearchInput)
 * - Bouton de création
 * - Sélecteur de vue (table/card/kanban)
 * - Bouton de rafraîchissement
 *
 * Composant UI pur, sans logique métier.
 */
export function CrudToolbar({
  searchValue,
  onSearch,
  onCreate,
  view,
  onViewChange,
  onRefresh,
}: CrudToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SearchInput
        value={searchValue}
        onChange={onSearch}
        placeholder="Rechercher..."
        className="flex-1 min-w-[200px]"
      />
      <div className="flex items-center gap-2">
        <Button variant="default" onClick={onCreate}>
          Créer
        </Button>
        <ViewSelector value={view} onChange={onViewChange} />
        <Button
          variant="ghost"
          size="icon"
          onClick={onRefresh}
          aria-label="Rafraîchir"
        >
          <RefreshCw className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

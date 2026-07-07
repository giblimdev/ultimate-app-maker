//// components/crud/CrudActions.tsx

/*
path: "components/crud/CrudActions.tsx",
    displayOrder: 22,
    role: "Boutons d'action génériques",
    responsibilities: [
      "Afficher Edit, Delete, Open (si fourni), Duplicate (si fourni)",
    ],
    fonctionnement:
      "Reçoit des callbacks optionnels et n'affiche que les boutons correspondants. UI pure. Rendue par CrudTable, jamais appelée directement par le module Workspace.",
    useby: ["components/crud/CrudTable.tsx"],
    props: [
      "onEdit?: () => void",
      "onDelete?: () => void",
      "onOpen?: () => void",
      "onDuplicate?: () => void",
    ],
    imports: ["Button", "Pencil, Trash2, ExternalLink, Copy (lucide-react)"],
    exports: [""],

    sideEffects: [],
    status: "a_creer",
    type: "generic",

*/
// components/crud/CrudActions.tsx
import { Button } from "@/components/ui/button";
import {
  Pencil,
  Trash2,
  ExternalLink,
  Copy,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

interface CrudActionsProps {
  /** Callback pour l'action d'édition */
  onEdit?: () => void;
  /** Callback pour l'action de suppression */
  onDelete?: () => void;
  /** Callback pour l'action d'ouverture (ex: voir le détail) */
  onOpen?: () => void;
  /** Callback pour l'action de duplication */
  onDuplicate?: () => void;
  /** Callback pour déplacer l'élément vers le haut */
  onMoveUp?: () => void;
  /** Callback pour déplacer l'élément vers le bas */
  onMoveDown?: () => void;
}

/**
 * Composant générique d'actions CRUD.
 * Affiche des boutons d'action (Open, MoveUp, MoveDown, Edit, Duplicate, Delete)
 * uniquement si le callback correspondant est fourni.
 * Utilisé par CrudTable pour injecter la colonne d'actions.
 */
export function CrudActions({
  onEdit,
  onDelete,
  onOpen,
  onDuplicate,
  onMoveUp,
  onMoveDown,
}: CrudActionsProps) {
  return (
    <div className="flex items-center gap-1">
      {onOpen && (
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={onOpen}
          aria-label="Ouvrir"
        >
          <ExternalLink className="h-4 w-4" />
        </Button>
      )}

      {onMoveUp && (
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={onMoveUp}
          aria-label="Monter"
        >
          <ArrowUp className="h-4 w-4" />
        </Button>
      )}

      {onMoveDown && (
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={onMoveDown}
          aria-label="Descendre"
        >
          <ArrowDown className="h-4 w-4" />
        </Button>
      )}

      {onEdit && (
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={onEdit}
          aria-label="Modifier"
        >
          <Pencil className="h-4 w-4" />
        </Button>
      )}

      {onDuplicate && (
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={onDuplicate}
          aria-label="Dupliquer"
        >
          <Copy className="h-4 w-4" />
        </Button>
      )}

      {onDelete && (
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-destructive hover:text-destructive"
          onClick={onDelete}
          aria-label="Supprimer"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}

//

/*
path: "components/crud/CrudEmpty.tsx",
    displayOrder: 30,
    role: "État vide",
    responsibilities: [
      "Afficher un message 'aucune donnée'",
      "Bouton créer optionnel",
    ],
    fonctionnement: "UI statique. Reçoit onCreate.",
    useby: ["components/crud/CrudTable.tsx"],
    props: ["title?: string", "description?: string", "onCreate?: () => void"],
    imports: ["Button", "FileText (lucide-react)"],
    exports: [""],

    sideEffects: [],
    status: "a_creer",
    type: "generic",

*/
// components/crud/CrudEmpty.tsx

import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

interface CrudEmptyProps {
  /** Titre affiché (défaut : "Aucune donnée") */
  title?: string;
  /** Description affichée (défaut : "Commencez par créer un élément.") */
  description?: string;
  /** Callback pour le bouton de création (optionnel) */
  onCreate?: () => void;
}

/**
 * Composant d'état vide pour les tableaux CRUD.
 * Affiche un message et un bouton de création optionnel.
 * Utilisé par CrudTable lorsque la liste de données est vide.
 */
export function CrudEmpty({
  title = "Aucune donnée",
  description = "Commencez par créer un élément.",
  onCreate,
}: CrudEmptyProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <FileText className="mb-4 h-16 w-16 text-muted-foreground" />
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        {description}
      </p>
      {onCreate && (
        <Button onClick={onCreate} className="mt-4">
          Créer
        </Button>
      )}
    </div>
  );
}

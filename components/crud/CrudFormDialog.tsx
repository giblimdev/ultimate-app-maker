//

/*
path: "components/crud/CrudFormDialog.tsx",
    displayOrder: 23,
    role: "Dialogue générique pour formulaire",
    responsibilities: [
      "Afficher une modal",
      "Contenir le formulaire (children)",
      "Gérer submit/cancel",
    ],
    fonctionnement:
      "Wrapper de Dialog. Reçoit children (le formulaire métier, ex: WorkspaceForm) et onSubmit.",
    useby: ["features/workspace/components/WorkspaceDialog.tsx"],
    props: [
      "open: boolean",
      "title: string",
      "loading: boolean",
      "onClose: () => void",
      "onSubmit: (data: unknown) => void",
      "children: ReactNode",
    ],
    imports: ["Dialog", "Button"],
    exports: [""],

    sideEffects: [],
    status: "to-dev",
    type: "generic",

*/
// components/crud/CrudFormDialog.tsx

import React, { useId } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface CrudFormDialogProps {
  /** Contrôle l'ouverture/fermeture du dialogue */
  open: boolean;
  /** Titre du dialogue */
  title: string;
  /** État de chargement (désactive les boutons et affiche un spinner) */
  loading: boolean;
  /** Callback appelé à la fermeture (annulation) */
  onClose: () => void;
  /** Callback appelé lors de la soumission du formulaire (transmis à l'enfant) */
  onSubmit: (data: unknown) => void;
  /** Formulaire enfant (ex: WorkspaceForm) */
  children: React.ReactNode;
}

/**
 * Dialogue générique pour formulaire CRUD.
 * Wrapper de Dialog qui contient un formulaire (children) et gère la soumission.
 * - Le formulaire enfant reçoit automatiquement les props `id`, `onSubmit` et `loading`.
 * - Le bouton "Enregistrer" est lié au formulaire via l'attribut `form`.
 * - Le bouton "Annuler" ferme le dialogue sans soumettre.
 */
export function CrudFormDialog({
  open,
  title,
  loading,
  onClose,
  onSubmit,
  children,
}: CrudFormDialogProps) {
  const formId = useId();

  // Cloner l'enfant unique pour lui injecter les props nécessaires
  const child = React.Children.only(children) as React.ReactElement<any>;
  const childWithProps = React.cloneElement(child, {
    id: formId,
    onSubmit,
    loading,
  });

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        {childWithProps}

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Annuler
          </Button>
          <Button type="submit" form={formId} disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Enregistrer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

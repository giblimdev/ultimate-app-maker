//

/*

path: "components/dialog/ConfirmDialog.tsx",
    displayOrder: 24,
    role: "Dialogue de confirmation générique",
    responsibilities: ["Afficher un message et des boutons Confirmer/Annuler"],
    fonctionnement: "Modal contrôlé. Reçoit onConfirm et onClose.",
    useby: ["features/workspace/components/WorkspaceDeleteDialog.tsx"],
    props: [
      "open: boolean",
      "title: string",
      "description?: string",
      "confirmLabel?: string",
      "loading?: boolean",
      "onConfirm: () => void",
      "onClose: () => void",
    ],
    imports: ["Dialog", "Button"],
    exports: [""],

    sideEffects: [],
    status: "existant",
    type: "generic",



*/

// components/dialog/ConfirmDialog.tsx

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

interface ConfirmDialogProps {
  /** Contrôle l'ouverture/fermeture du dialogue */
  open: boolean;
  /** Titre du dialogue */
  title: string;
  /** Description (message de confirmation) */
  description?: string;
  /** Libellé du bouton de confirmation (défaut : "Confirmer") */
  confirmLabel?: string;
  /** État de chargement (désactive le bouton et affiche un spinner) */
  loading?: boolean;
  /** Callback appelé lors de la confirmation */
  onConfirm: () => void;
  /** Callback appelé à la fermeture (annulation) */
  onClose: () => void;
}

/**
 * Dialogue de confirmation générique.
 * Utilisé pour les actions destructrices ou nécessitant une validation explicite.
 * Affiche un titre, une description et deux boutons (Annuler / Confirmer).
 * Le bouton de confirmation peut être en état de chargement.
 */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirmer",
  loading = false,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const handleConfirm = () => {
    onConfirm();
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Annuler
          </Button>
          <Button
            variant="destructive"
            onClick={handleConfirm}
            disabled={loading}
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

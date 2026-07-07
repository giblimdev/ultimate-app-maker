//components/workSpace/WorkspaceHeader.tsx

/* 
path: "components/workSpace/WorkspaceHeader.tsx",
    displayOrder: 3,
    role: "En-tête informatif",
    responsibilities: ["Afficher le titre, la description et le compteur"],
    fonctionnement:
      "Composant UI pur, sans état. Reçoit le nombre de workspaces en props.",
    useby: ["features/workspace/components/WorkspacePage.tsx"],
    props: ["count: number"],
    imports: ["Building2 (lucide-react)"],
    sideEffects: [],
    status: "a_creer",
    type: "component",
    
    */
// components/workSpace/WorkspaceHeader.tsx

import { Building2 } from "lucide-react";

interface WorkspaceHeaderProps {
  /** Nombre de workspaces à afficher */
  count: number; // donner parWorkspacePage.tsx
}

/**
 * En-tête informatif pour la page des workspaces.
 * Affiche le titre, une description et le compteur de workspaces.
 * Composant UI pur, sans état.
 */
export function WorkspaceHeader({ count }: WorkspaceHeaderProps) {
  return (
    <div className="flex items-center gap-4 border-b pb-4">
      <div className="rounded-lg bg-primary/10 p-3">
        <Building2 className="h-6 w-6 text-primary" />
      </div>
      <div>
        <h1 className="text-2xl font-bold">Workspaces</h1>
        <p className="text-sm text-muted-foreground">
          Gérez vos espaces de travail — {count} workspace{count > 1 ? "s" : ""}{" "}
          au total
        </p>
      </div>
    </div>
  );
}

import { Users } from "lucide-react";

interface PersonaHeaderProps {
  /** Nombre total de personas (ou nombre filtré) */
  count: number;
  /** Nom du projet parent (optionnel) */
  projectName?: string;
}

/**
 * En-tête informatif pour la page des personas.
 * Affiche le titre, le compteur et éventuellement le nom du projet.
 * Composant UI pur.
 */
export default function PersonaHeader({
  count,
  projectName,
}: PersonaHeaderProps) {
  return (
    <div className="flex items-center gap-2">
      <Users className="h-5 w-5 text-muted-foreground" />
      <h1 className="text-2xl font-bold">Personas</h1>
      <span className="text-sm text-muted-foreground">
        ({count} {count > 1 ? "éléments" : "élément"})
        {projectName && ` · ${projectName}`}
      </span>
    </div>
  );
}

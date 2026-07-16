// src/features/teams/components/team-tree-view.tsx
"use client";

// Import du type sérialisé depuis le store
import { SerializedTeam } from "../hooks/use-team-store";
// Import du composant récursif qui gère chaque nœud de l'arbre
import { TeamTreeNode } from "./team-tree-node";

interface TeamTreeViewProps {
  allTeams: SerializedTeam[];
}

export function TeamTreeView({ allTeams }: TeamTreeViewProps) {
  // 1. Filtrer pour obtenir uniquement les équipes racines (celles qui n'ont pas de parentId)
  const rootTeams = allTeams.filter((team) => !team.parentId);

  // 2. Gestion du cas vide
  if (rootTeams.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500 border-2 border-dashed rounded-lg">
        Aucune équipe racine trouvée. Créez une équipe sans parent pour
        commencer.
      </div>
    );
  }

  // 3. Rendu de l'arbre : on mappe sur les racines, et le composant TeamTreeNode s'occupera de trouver ses propres enfants
  return (
    <div className="flex flex-col gap-2 w-full">
      {rootTeams.map((rootTeam) => (
        <TeamTreeNode
          key={rootTeam.id}
          team={rootTeam}
          allTeams={allTeams}
          depth={0} // On commence à la profondeur 0 (pas de marge à gauche)
        />
      ))}
    </div>
  );
}

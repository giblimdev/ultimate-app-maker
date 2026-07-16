// src/features/teams/components/tree-node.tsx
"use client";

import { useState } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";

// 3. Import du type SerializedTeam depuis le store
import { SerializedTeam } from "../hooks/use-team-store";
import { TeamListItem } from "./team-list-item";

interface TeamTreeNodeProps {
  team: SerializedTeam;
  allTeams: SerializedTeam[];
  depth?: number;
}

export function TeamTreeNode({ team, allTeams, depth = 0 }: TeamTreeNodeProps) {
  const [isOpen, setIsOpen] = useState(true);

  const children = allTeams.filter((t) => t.parentId === team.id);

  return (
    <div
      style={{ marginLeft: `${depth * 24}px` }}
      className="transition-all w-full"
    >
      <div className="flex items-center gap-2 w-full">
        {children.length > 0 ? (
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 text-gray-500 hover:bg-gray-100 rounded"
            aria-label={isOpen ? "Réduire" : "Déplier"}
          >
            {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>
        ) : (
          <div className="w-6" />
        )}

        <div className="flex-1">
          <TeamListItem team={team} />
        </div>
      </div>

      {isOpen && children.length > 0 && (
        <div className="mt-1 border-l border-gray-200 pl-2 ml-3 space-y-2">
          {children.map((child) => (
            <TeamTreeNode
              key={child.id}
              team={child}
              allTeams={allTeams}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

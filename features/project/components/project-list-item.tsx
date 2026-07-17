"use client";

import Link from "next/link"; // <-- Import ajouté
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Pencil, Users } from "lucide-react";
import { ProjectItem } from "../hooks/use-project-store";

interface ProjectListItemProps {
  project: ProjectItem;
  onEdit: (project: ProjectItem) => void;
}

export function ProjectListItem({ project, onEdit }: ProjectListItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: project.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const statusColors: Record<string, string> = {
    DRAFT: "bg-gray-100 text-gray-800",
    ACTIVE: "bg-green-100 text-green-800",
    ARCHIVED: "bg-yellow-100 text-yellow-800",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-4 p-4 border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
    >
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground"
      >
        <GripVertical className="w-5 h-5" />
      </button>

      {/* Zone cliquable vers la page du projet */}
      <Link
        href={`/project/${project.id}/itemScrum`}
        className="flex-1 min-w-0 hover:text-primary transition-colors"
      >
        <h3 className="text-sm font-semibold text-gray-900 truncate">
          {project.name}
        </h3>
        <p className="text-xs text-muted-foreground truncate hidden md:block">
          {project.description || "Aucune description"}
        </p>
      </Link>

      <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground w-40">
        <Users className="w-4 h-4" />
        <span className="truncate">{project.team?.name || "N/A"}</span>
      </div>

      <span
        className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[project.status]} w-24 text-center`}
      >
        {project.status}
      </span>

      <button
        onClick={() => onEdit(project)}
        className="text-muted-foreground hover:text-primary transition-colors p-1"
      >
        <Pencil className="w-4 h-4" />
      </button>
    </div>
  );
}

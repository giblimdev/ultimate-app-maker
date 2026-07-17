//@/src / features / projects / components / project - card.tsx;
"use client";

import Link from "next/link"; // <-- Import ajouté
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Pencil, Users } from "lucide-react";
import { ProjectItem } from "../hooks/use-project-store";

interface ProjectCardProps {
  project: ProjectItem;
  onEdit: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onEdit }: ProjectCardProps) {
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
      className="bg-background border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4"
    >
      <div className="flex justify-between items-start">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground p-1 -ml-1"
        >
          <GripVertical className="w-5 h-5" />
        </button>
        <span
          className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[project.status]}`}
        >
          {project.status}
        </span>
      </div>

      {/* Zone cliquable vers la page du projet */}
      <Link
        href={`/project/${project.id}/itemScrum`}
        className="flex-1 hover:text-primary transition-colors"
      >
        <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
          {project.description || "Aucune description"}
        </p>
      </Link>

      <div className="flex justify-between items-center pt-4 border-t border-border">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="w-4 h-4" />
          <span>{project.team?.name || "N/A"}</span>
        </div>
        <button
          onClick={() => onEdit(project)}
          className="text-muted-foreground hover:text-primary transition-colors p-1"
        >
          <Pencil className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// src/app/dashboard/dashboard-client.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  FolderKanban,
  ListChecks,
  AlertCircle,
  Users2,
  ArrowRight,
} from "lucide-react";

// Types
type ProjectStatus = "DRAFT" | "ACTIVE" | "ARCHIVED";
type ItemType = "TYPE" | "EPIC" | "USERSTORY" | "TASK";
type Priority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

interface ProjectProps {
  id: string;
  name: string;
  description: string | null;
  status: ProjectStatus;
  team: { name: string } | null;
}

interface TaskProps {
  id: string;
  name: string;
  type: ItemType;
  status: string | null;
  priority: Priority | null;
  project: { name: string } | null;
}

interface DashboardClientViewProps {
  stats: {
    workspacesCount: number;
    activeProjectsCount: number;
    inProgressTasksCount: number;
    criticalTasksCount: number;
  };
  projects: ProjectProps[];
  tasks: TaskProps[];
}

export function DashboardClientView({
  stats,
  projects,
  tasks,
}: DashboardClientViewProps) {
  const [activeTab, setActiveTab] = useState<"projects" | "tasks">("projects");

  // On définit le tableau des stats ICI, dans le client component
  const statsArray = [
    {
      icon: Building2,
      label: "Workspaces",
      value: stats.workspacesCount,
      color: "text-blue-500",
    },
    {
      icon: FolderKanban,
      label: "Projets Actifs",
      value: stats.activeProjectsCount,
      color: "text-green-500",
    },
    {
      icon: ListChecks,
      label: "Tâches en cours",
      value: stats.inProgressTasksCount,
      color: "text-orange-500",
    },
    {
      icon: AlertCircle,
      label: "Priorité Critique",
      value: stats.criticalTasksCount,
      color: "text-red-500",
    },
  ];

  return (
    <>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statsArray.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-background border border-border rounded-xl p-5 flex items-center gap-4 shadow-sm"
          >
            <div className={`p-3 rounded-lg bg-muted ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tabs Switcher */}
      <div className="flex gap-2 mb-6 border-b border-border">
        <button
          onClick={() => setActiveTab("projects")}
          className={`px-4 py-2 font-medium transition-colors relative -mb-px border-b-2 ${
            activeTab === "projects"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          Mes Projets
        </button>
        <button
          onClick={() => setActiveTab("tasks")}
          className={`px-4 py-2 font-medium transition-colors relative -mb-px border-b-2 ${
            activeTab === "tasks"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          Mes Tâches (ItemScrum)
        </button>
      </div>

      {/* Contenu Dynamique */}
      {activeTab === "projects" ? (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-background border border-border rounded-xl p-6 hover:shadow-lg transition-shadow group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-muted rounded-lg">
                  <FolderKanban className="w-5 h-5 text-muted-foreground" />
                </div>
                <StatusBadge status={project.status} />
              </div>
              <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">
                {project.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {project.description}
              </p>
              <div className="flex justify-between items-center pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users2 className="w-4 h-4" />
                  {project.team?.name || "N/A"}
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          layout
          className="bg-background border border-border rounded-xl overflow-hidden"
        >
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr className="text-left text-sm text-muted-foreground">
                <th className="px-6 py-3 font-medium">Tâche</th>
                <th className="px-6 py-3 font-medium hidden md:table-cell">
                  Projet
                </th>
                <th className="px-6 py-3 font-medium">Statut</th>
                <th className="px-6 py-3 font-medium hidden md:table-cell">
                  Priorité
                </th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr
                  key={task.id}
                  className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <ItemTypeBadge type={task.type} />
                      <span className="font-medium text-sm">{task.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground hidden md:table-cell">
                    {task.project?.name || "N/A"}
                  </td>
                  <td className="px-6 py-4">
                    <TaskStatusBadge status={task.status} />
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <PriorityBadge priority={task.priority} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}
    </>
  );
}

// --- Badges & Helpers ---

const StatusBadge = ({ status }: { status: ProjectStatus }) => {
  const styles: Record<ProjectStatus, string> = {
    DRAFT: "bg-gray-100 text-gray-800",
    ACTIVE: "bg-green-100 text-green-800",
    ARCHIVED: "bg-yellow-100 text-yellow-800",
  };
  return (
    <span
      className={`text-xs px-2 py-1 rounded-full font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
};

const TaskStatusBadge = ({ status }: { status: string | null }) => {
  const styles: Record<string, string> = {
    TODO: "bg-gray-100 text-gray-800",
    IN_PROGRESS: "bg-blue-100 text-blue-800",
    REVIEW: "bg-purple-100 text-purple-800",
    DONE: "bg-green-100 text-green-800",
  };
  const labels: Record<string, string> = {
    TODO: "À faire",
    IN_PROGRESS: "En cours",
    REVIEW: "En revue",
    DONE: "Terminé",
  };
  const safeStatus = status || "TODO";
  return (
    <span
      className={`text-xs px-2 py-1 rounded-full font-medium ${styles[safeStatus] || "bg-gray-100"}`}
    >
      {labels[safeStatus] || safeStatus}
    </span>
  );
};

const PriorityBadge = ({ priority }: { priority: Priority | null }) => {
  if (!priority) return null;
  const styles: Record<Priority, string> = {
    LOW: "bg-gray-100 text-gray-600",
    MEDIUM: "bg-blue-100 text-blue-600",
    HIGH: "bg-orange-100 text-orange-600",
    CRITICAL: "bg-red-100 text-red-600",
  };
  return (
    <span
      className={`text-xs px-2 py-1 rounded-full font-medium ${styles[priority]}`}
    >
      {priority}
    </span>
  );
};

const ItemTypeBadge = ({ type }: { type: ItemType }) => {
  const labels: Record<ItemType, string> = {
    EPIC: "Epic",
    USERSTORY: "US",
    TASK: "Task",
    TYPE: "Type",
  };
  return (
    <span className="text-xs font-mono bg-muted text-muted-foreground px-2 py-1 rounded">
      {labels[type] || type}
    </span>
  );
};

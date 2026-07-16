// src/app/dashboard/page.tsx
import Link from "next/link";
import { FolderKanban, Building2 } from "lucide-react";
import prisma from "@/lib/prisma";
import { getConnectedUser } from "@/utils/GetConnectedUser";
import DisplayUser from "@/components/common/DisplayUser";
import { DashboardClientView } from "./dashboard-client";

export default async function DashboardPage() {
  const user = await getConnectedUser();

  // 1. Récupération des Statistiques (basées sur le schéma)
  const workspacesCount = await prisma.team.count({
    where: { teamType: "WORKSPACE" },
  });

  const activeProjectsCount = await prisma.project.count({
    where: { status: "ACTIVE" },
  });

  const inProgressTasksCount = await prisma.itemScrum.count({
    where: { status: "IN_PROGRESS" },
  });

  const criticalTasksCount = await prisma.itemScrum.count({
    where: { priority: "CRITICAL" },
  });

  // 2. Récupération des entités pour l'affichage
  const recentProjects = await prisma.project.findMany({
    include: { team: true },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  const recentTasks = await prisma.itemScrum.findMany({
    include: { project: true },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  // 3. Sérialisation des dates
  const serializedProjects = recentProjects.map((p) => ({
    ...p,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));

  const serializedTasks = recentTasks.map((t) => ({
    ...t,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  }));

  // On passe juste les nombres, pas d'objets complexes !
  const statsData = {
    workspacesCount,
    activeProjectsCount,
    inProgressTasksCount,
    criticalTasksCount,
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-background border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">Dashboard</h1>
          <DisplayUser />
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Header de bienvenue avec les boutons d'accès rapide */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              Bienvenue, {user?.name || "Utilisateur"} 👋
            </h2>
            <p className="text-muted-foreground mt-1">
              Voici un aperçu de vos espaces de travail et de vos tâches en
              cours.
            </p>
          </div>

          {/* Groupe de boutons d'action */}
          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href="/workSpace"
              className="border border-border bg-background text-foreground px-4 py-2.5 rounded-lg font-medium flex items-center gap-2 hover:bg-muted transition-colors self-start"
            >
              <Building2 className="w-4 h-4" />
              Workspaces & Teams
            </Link>

            <Link
              href="/project"
              className="bg-primary text-primary-foreground px-4 py-2.5 rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors self-start"
            >
              <FolderKanban className="w-4 h-4" />
              Gérer les Projets
            </Link>
          </div>
        </div>

        <DashboardClientView
          stats={statsData}
          projects={serializedProjects}
          tasks={serializedTasks}
        />
      </main>
    </div>
  );
}

//@/

/*

src/
├── app/
│   └── projects/
│       └── page.tsx    ✅           # Point d'entrée (Server Component)
├── features/
│   └── projects/
│       ├── actions/
│       │   └── project-actions.ts # Logique serveur (Safe Action & Prisma) ✅
│       ├── components/
│       │   ├── project-view.tsx   # Vue principale (Toggle List/Card, DnD)✅
│       │   ├── project-card.tsx   # Vue Carte✅
│       │   ├── project-list-item.tsx # Vue Ligne ✅
│       │   └── project-form.tsx   # Formulaire Création/Édition (avec auto-slug)✅
│       └── hooks/
│           └── use-project-store.ts # État local Zustand (DnD, Tri)✅

dois gerer la hierarchie corectement en accord avec le schema . si besopins le demander interdi de alluciné.
 */

// src/app/projects/page.tsx
import prisma from "@/lib/prisma";
import { ProjectView } from "@/features/project/components/project-view";
import DisplayUser from "@/components/common/DisplayUser";
import HardBackLog from "./HardBackLog";

export default async function ProjectsPage() {
  // 1. On récupère les projets AVEC la team associée
  const projects = await prisma.project.findMany({
    include: { team: true },
    orderBy: { displayOrder: "asc" },
  });

  // 2. On récupère toutes les teams pour le menu déroulant du formulaire
  const teams = await prisma.team.findMany({
    orderBy: { name: "asc" },
  });

  // Sérialisation des projets
  const serializedProjects = projects.map((p) => ({
    ...p,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));

  // Sérialisation des teams
  const serializedTeams = teams.map((t) => ({
    ...t,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  }));

  return (
    <main className="container mx-auto p-4 md:p-8 space-y-8">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
            Projets
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Gérez vos projets applicatifs et leur cycle de vie.
          </p>
        </div>
        <div className="flex-shrink-0">
          <DisplayUser />
        </div>
      </header>

      <section>
        {/* 3. On passe les teams en prop */}
        <ProjectView
          initialProjects={serializedProjects as any}
          availableTeams={serializedTeams as any}
        />
      </section>
      <section>
        <HardBackLog />
      </section>
    </main>
  );
}

//@/app/project/[projectId]/persona/pages.tsx

/*

met a jour ce script pour persona




*/

import React from "react";

import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { ItemScrumManager } from "@/features/item-scrum/components/item-scrum-manager";
import DisplayUser from "@/components/common/DisplayUser";
import Persona from "../Parsona";

export default async function ProjectDetailPage({
  params,
}: {
  // Dans Next.js 15+, params est une Promesse qu'il faut "await"
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;

  // 1. Récupération du projet avec sa team
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: { team: true },
  });

  if (!project) notFound();

  // 2. Récupération de tous les items du projet AVEC les fichiers liés
  const items = await prisma.itemScrum.findMany({
    where: { projectId: projectId },
    include: {
      projectItemFiles: true, // <-- C'est ici que l'on inclut les ProjectItemFile !
    },
    orderBy: { createdAt: "asc" },
  });

  // 3. Sérialisation des dates pour le Client Component
  const serializedItems = items.map((item) => ({
    ...item,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
    // On sérialise aussi les dates des fichiers liés (au cas où on en a besoin plus tard)
    linkedFiles: item.projectItemFiles.map((file) => ({
      ...file,
      createdAt: file.createdAt.toISOString(),
      updatedAt: file.updatedAt.toISOString(),
    })),
  }));

  return (
    <main className="container mx-auto p-4 md:p-8 space-y-8">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b">
        <div>
          <span className="text-sm text-muted-foreground">
            {project.team?.name}
          </span>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            {project.name}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {project.description}
          </p>
        </div>
        <DisplayUser />
      </header>
      <Persona />
      {/* Gestionnaire d'items Scrum (Vue Hiérarchique) */}
      <section>
        <ItemScrumManager
          initialItems={serializedItems}
          projectId={project.id}
        />
      </section>
    </main>
  );
}

/*
model Persona {
  id           String   @id @default(cuid())
  displayOrder Int      @default(0)
  role         String
  besoins      String[]
  isActive     Boolean  @default(true)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  creatorId    String
  creator      User     @relation(fields: [creatorId], references: [id], onDelete: Cascade)

  projectId String
  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
}
*/

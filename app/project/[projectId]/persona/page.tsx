//@/app/project/[projectId]/persona/pages.tsx

/*
  path :         /app/project/[projectId]/persona/page.tsx
  description :  Page Server Component affichant les Personas et le backlog Scrum d'un projet spécifique.
  role :         Point d'entrée de la route. Récupère les données via Prisma, les sérialise pour le client, et orchestre l'affichage du PersonaView et de l'ItemScrumManager.
  functioning :  Lit l'ID du projet depuis les `params` (asynchrone dans Next.js 15+). Effectue 3 requêtes Prisma : le projet (avec sa team), les personas, et les items Scrum (avec leurs fichiers liés). Convertit les objets Date en chaînes ISO avant de les passer aux Client Components.

  imports :
  - import prisma from "@/lib/prisma";
  - import { notFound } from "next/navigation";
  - import { ItemScrumManager } from "@/features/item-scrum/components/item-scrum-manager";
  - import DisplayUser from "@/components/common/DisplayUser";
  - import { PersonaView } from "@/features/persona/components/persona-view";
  
  exports : 
  - export default async function PersonaPage({ params })
  
  props  : 
  - params: Promise<{ projectId: string }> (Paramètres d'URL dynamiques)
  
  usedBy :  
  - Next.js routing system (App Router)
  
  notes :   
  - Renvoie une page 404 (notFound()) si le projectId ne correspond à aucun projet.
  - Le mappage `linkedFiles` est nécessaire pour renommer la relation Prisma `projectItemFiles` en `linkedFiles` attendu par le store Zustand de l'ItemScrum.
*/

import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { ItemScrumManager } from "@/features/item-scrum/components/item-scrum-manager";
import DisplayUser from "@/components/common/DisplayUser";
import { PersonaView } from "@/features/persona/components/persona-view"; // <-- Correction de l'import

export default async function PersonaPage({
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

  // 2. Récupération des Personas du projet
  const personas = await prisma.persona.findMany({
    where: { projectId: projectId },
    orderBy: { displayOrder: "asc" },
  });

  // 3. Sérialisation des Personas pour le Client Component
  const serializedPersonas = personas.map((p) => ({
    ...p,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));

  // 4. Récupération de tous les items Scrum AVEC les fichiers liés
  const items = await prisma.itemScrum.findMany({
    where: { projectId: projectId },
    include: {
      projectItemFiles: true, // Relation Prisma
    },
    orderBy: { createdAt: "asc" },
  });

  // 5. Sérialisation des items Scrum
  const serializedItems = items.map((item) => ({
    ...item,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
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
            {project.name} - Personas
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Définissez les rôles et les besoins de vos utilisateurs cibles.
          </p>
        </div>
        <DisplayUser />
      </header>

      {/* Affichage des Personas */}
      <PersonaView
        initialPersonas={serializedPersonas as any}
        projectId={project.id}
      />

      {/* Gestionnaire d'items Scrum (Vue Hiérarchique) */}
      <section>
        <h2 className="text-xl font-bold mb-4">Backlog & Tâches</h2>
        <ItemScrumManager
          initialItems={serializedItems}
          projectId={project.id}
        />
      </section>
    </main>
  );
}
/*
## Error Type
Console TypeError

## Error Message
Cannot read properties of undefined (reading 'findMany')


    at PersonaPage (app\project\[projectId]\persona\page.tsx:35:41)

## Code Frame
  33 |
  34 |   // 2. Récupération des Personas du projet
> 35 |   const personas = await prisma.persona.findMany({
     |                                         ^
  36 |     where: { projectId: projectId },
  37 |     orderBy: { displayOrder: "asc" },
  38 |   });

Next.js version: 16.2.6 (Turbopack)


*/

// app/workspace/page.tsx

/*
// type: page
// role: Page d'entree du CRUD team (organisation team????).
//        les fonctionnalités prévues (vues, filtres, DnD)
// fonctionnement:
// imports:
// useby:
//   - Route /workspace (layout racine)
// noteIA: merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.
//
*/
/*

 Architecture des Dossiers 
Place ton code de manière à pouvoir le réutiliser pour d'autres entités (ex: Project, ItemScrum).

src/
├── app/
│   └── (dashboard)/
│       └── teams/
│           └── page.tsx  ✅        # Point d'entrée (Server Component)
├── features/
│   └── teams/
│       ├── actions/              # Logique serveur (Next Safe Action)
│       │   └── team-actions.ts   ✅
│       ├── components/           # UI spécifique aux équipes
│       │   ├── team-tree-view.tsx  ✅
│       │   ├── team-card.tsx  ✅
│       │   ├── team-list-item.tsx ✅
│       │   └── team-form.tsx  ✅
│       ├── hooks/                # Logique client (Zustand / React Query)
│       │   └── use-team-store.ts
│       └── types.ts              # Types et validations Zod
├── components/
│   └── shared/                   # Composants DnD réutilisables
│       ├── sortable-context.tsxv ✅
│       └── tree-node.tsx ✅


import prisma from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";


// ne phere pas la hyrarchie ni dans le formulaire ni dans le D&D
*/

// app/workspace/page.tsx
import prisma from "@/lib/prisma";
import { TeamView } from "@/features/teams/components/team-view";
import DisplayUser from "@/components/common/DisplayUser";
import WorkspacePresentationPage from "./DocWorkSpasePage"; // (Note: vérifie si c'est DocWorkspacePage dans ton dossier)

export default async function WorkspacePage() {
  // 1. Récupération des équipes/workspaces depuis la base de données
  const teams = await prisma.team.findMany({
    orderBy: {
      displayOrder: "asc",
    },
  });

  // 2. Sérialisation des dates pour éviter l'erreur Next.js
  // (Next.js ne peut pas passer des objets Date complets du Server au Client)
  const serializedTeams = teams.map((team) => ({
    ...team,
    createdAt: team.createdAt.toISOString(),
    updatedAt: team.updatedAt.toISOString(),
  }));

  return (
    <main className="container mx-auto p-4 md:p-8 space-y-8">
      {/* En-tête de la page avec l'utilisateur connecté */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-100">
            Workspaces & Teams
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Gérez vos espaces de travail, organisations et équipes
            fonctionnelles.
          </p>
        </div>
        <div className="flex-shrink-0">
          <DisplayUser />
        </div>
      </header>

      {/* Section principale de gestion des équipes (CRUD, DnD, Vues) */}
      <section>
        <TeamView initialTeams={serializedTeams as any} />
        {/* 
          Utilisation de "as any" car les dates sont devenues des strings (ISOString).
          Si ton type Prisma génère une erreur, tu peux créer un type étendu 
          ou modifier le type de initialTeams dans TeamView pour accepter des strings.
        */}
      </section>
      {/* Section de présentation / documentation (composant importé) */}
      <section className="bg-white border rounded-lg shadow-sm p-4 md:p-6">
        <WorkspacePresentationPage />
      </section>
    </main>
  );
}

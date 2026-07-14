//@/app/workspace/page.tsx

/*
/path: "app/workspaces/page.tsx",
    displayOrder: 1,
    role: "Page principale SSR des workspaces",
    responsibilities: [
      "Charger les données initiales via Server Action getWorkspaces",
      "Passer initialWorkspaces à WorkspacePage",
    ],
    fonctionnement:
      "Server Component async. Point d'entrée du module workspaces. Ne contient aucune logique métier, uniquement le fetch initial.",
    useby: ["Navigation principale (menu app)"],
    imports: ["getWorkspaces (action)", "WorkspacePage"],
    sideEffects: [],
    exports: ["default"],
    status: "to-dev",
    type: "page",
/*
app/
├── workspaces/
│       ├── page.tsx                   # Liste des workspaces 
│       ├── [id]/
│           └── page.tsx               # Détail d'un workspace 
│    
│                    
├── lib/
│   ├── prisma.ts                      # Client Prisma (singleton)
│   ├── actions/
│   │   └── workspace.actions.ts       # Server Actions (CRUD)
│   ├── validations/
│   │   └── workspace.schema.ts        # Schémas Zod pour validation
│   
│          
├── components/
│   ├── workspaces/
│   │   ├── WorkspaceList.tsx
│   │   ├── WorkspaceCard.tsx
│   │   ├── WorkspaceForm.tsx
│   │   ├── WorkspaceDeleteButton.tsx
│   │   └── WorkspaceDetail.tsx
│   └── ui/                            # composants réutilisables (shadcn/ui)
└── types/
    └── workspace.ts                   # types TypeScript (Zod infer, etc.)


*/

// app/workspaces/page.tsx

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { getWorkspacesByUser } from "@/features/workspace/data/queries";
import { workspaceMapper } from "@/features/workspace/workspace.mapper";
import WorkspacePage from "@/components/workSpace/WorkSpacePage";
import { redirect } from "next/navigation";

export default async function WorkspacesPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    redirect("/auth/sigin");
  }

  try {
    const prismaWorkspaces = await getWorkspacesByUser(session.user.id);
    const workspaces = prismaWorkspaces.map((w) => workspaceMapper.toDto(w));
    return (
      <>
        <WorkspacePage initialWorkspaces={workspaces} />
      </>
    );
  } catch (error) {
    console.error("Erreur lors du chargement des workspaces:", error);
    throw error; 
  }
}

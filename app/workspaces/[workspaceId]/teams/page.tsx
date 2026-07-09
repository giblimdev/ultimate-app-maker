//@/app/workspaces/[workspaceId]/teams/page.tsx
// app/workspaces/[workspaceId]/teams/page.tsx

/*
 path: "app/workspaces/[workspaceId]/teams/page.tsx",
    displayOrder: 1,
    role: "Page SSR des équipes d'un workspace",
    responsibilities: [
      "Récupérer le paramètre d'URL : workspaceId",
      "Charger les données initiales via getTeams (Server Action)",
      "Passer initialTeams et workspaceId à TeamPage",
    ],
    fonctionnement:
      "Server Component async. Point d'entrée du module Team pour un workspace.",
    useby: ["Liens internes / partage d'URL"],
    imports: ["getTeams (action)", "TeamPage"],
    sideEffects: [],
    exports: ["default"],
    status: "to-dev",
    note: "La route est dynamique : /workspaces/[workspaceId]/teams",
    type: "page",
    why: "C'est la page qui est affichée quand l'utilisateur navigue vers /workspaces/[workspaceId]/teams. Elle est responsable du chargement initial des données.",
    dependsOn: ["getTeams (action)", "TeamPage (component)"],
    testStrategy:
      "Vérifier que la page charge bien les données et les passe à TeamPage.",


*/
// app/workspaces/[workspaceId]/teams/page.tsx

import { getTeams } from "@/actions/team/getTeams";
import TeamPage from "@/components/team/TeamPage";

interface TeamsPageProps {
  params: {
    workspaceId: string;
  };
}

/**
 * Page SSR des équipes d'un workspace.
 * Récupère les données initiales via Server Action et les passe au composant client.
 */
export default async function TeamsPage({ params }: TeamsPageProps) {
  const { workspaceId } = await params;

  // Chargement des équipes via la Server Action
  const teams = await getTeams(workspaceId);

  // Rendu du composant client avec les données SSR
  return (
    <div>
      <h1>Team Management</h1>
      <TeamPage initialTeams={teams} workspaceId={workspaceId} />
    </div>
  );
}

//

/*

  path: "app/workspaces/[workspaceId]/teams/[teamId]/projects/page.tsx",
    displayOrder: 1,
    role: "Page SSR des projets d'une équipe",
    responsibilities: [
      "Récupérer les paramètres d'URL : workspaceId, teamId",
      "Charger les données initiales via getProjects (Server Action)",
      "Passer initialProjects, teamId et workspaceId à ProjectPage",
    ],
    fonctionnement:
      "Server Component async. Point d'entrée du module Project pour une équipe donnée.",
    useby: ["Liens internes / partage d'URL"],
    imports: ["getProjects (action)", "ProjectPage"],
    sideEffects: [],
    exports: ["default"],
    status: "to-dev",
    note: "La route est dynamique : /workspaces/[workspaceId]/teams/[teamId]/projects",
    type: "page",
    why: "Cette page est affichée quand l'utilisateur navigue vers les projets d'une équipe spécifique.",
    dependsOn: ["getProjects (action)", "ProjectPage (component)"],
    testStrategy: "Vérifier que la page charge les données et les passe à ProjectPage.",
  

*/
// app/workspaces/[workspaceId]/teams/[teamId]/projects/page.tsx

import { getProjects } from "@/actions/project/getProjects";
import ProjectPage from "@/components/project/ProjectPage";

interface ProjectsPageProps {
  params: {
    workspaceId: string;
    teamId: string;
  };
}

/**
 * Page SSR des projets d'une équipe.
 * Récupère les paramètres d'URL (workspaceId, teamId) et charge les données initiales
 * via la Server Action getProjects.
 * Passe les données et les paramètres au composant client ProjectPage.
 */
export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { workspaceId, teamId } = await params;

  // Chargement des projets via la Server Action (retourne les DTOs)
  const projects = await getProjects(teamId);

  // Rendu du composant client avec les données SSR et les identifiants
  return (
    <div>
      <p>[teamId]/projects/page.tsx</p>
      <ProjectPage
        initialProjects={projects}
        teamId={teamId}
        workspaceId={workspaceId}
      />
    </div>
  );
}

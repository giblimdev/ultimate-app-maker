// app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/epics/page.tsx

import { getEpics } from "@/actions/epic/getEpics";
import EpicPage from "@/components/epic/EpicPage";

interface EpicsPageProps {
  params: {
    workspaceId: string;
    teamId: string;
    projectId: string;
  };
}

/**
 * Page SSR des epics d'un projet.
 * Récupère les paramètres d'URL (workspaceId, teamId, projectId) et charge les données initiales
 * via la Server Action getEpics.
 * Passe les données et les paramètres au composant client EpicPage.
 */
export default async function EpicsPage({ params }: EpicsPageProps) {
  const { workspaceId, teamId, projectId } = await params;

  // Chargement des epics via la Server Action (retourne les DTOs)
  const epics = await getEpics(projectId);

  // Rendu du composant client avec les données SSR et les identifiants
  return (
    <div>
      <h1></h1>
      <EpicPage
        initialEpics={epics}
        projectId={projectId}
        teamId={teamId}
        workspaceId={workspaceId}
      />
    </div>
  );
}

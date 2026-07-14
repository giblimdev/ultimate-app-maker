// app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/epics/page.tsx

import { getEpics } from "@/actions/epic/getEpics";
import EpicPage from "@/components/epic/EpicPage";

interface EpicsPageProps {
  params: Promise<{
    workspaceId: string;
    teamId: string;
    projectId: string;
  }>;
}

export default async function EpicsPage({ params }: EpicsPageProps) {
  const { workspaceId, teamId, projectId } = await params;

  console.log("[EpicsPage] IDs déballés :", { workspaceId, teamId, projectId });

  const epics = await getEpics(projectId);
  console.log(`[EpicsPage] ${epics.length} epics chargés`);

  return (
    <div>
      <h1>PAGE EPIC MANAGER</h1>
      <EpicPage
        initialEpics={epics}
        projectId={projectId}
        teamId={teamId}
        workspaceId={workspaceId}
      />
    </div>
  );
}

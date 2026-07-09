import { getEpicUserStories } from "@/actions/userStory/getEpicUserStories";
import { getEpicById } from "@/features/epic/data/queries";
import { epicMapper } from "@/features/epic/epic.mapper";
import UserStoryPage from "@/components/userStory/UserStoryPage";

interface EpicUserStoriesPageProps {
  params: Promise<{
    workspaceId: string;
    teamId: string;
    projectId: string;
    epicId: string;
  }>;
}

export default async function EpicUserStoriesPage({
  params,
}: EpicUserStoriesPageProps) {
  const { workspaceId, teamId, projectId, epicId } = await params;

  // 🔥 LOG de l'epicId
  console.log("[EpicUserStoriesPage] epicId reçu :", epicId);

  // Charger les user stories de l'epic
  const initialUserStories = await getEpicUserStories(epicId);
  console.log(
    "[EpicUserStoriesPage] initialUserStories :",
    initialUserStories.length,
  );

  // (Optionnel) Récupérer le nom de l'epic pour l'en-tête
  const prismaEpic = await getEpicById(epicId, projectId);
  const epicName = prismaEpic?.name;

  return (
    <div>
      <h1>Page de CRUD User Stories</h1>
      <UserStoryPage
        initialUserStories={initialUserStories}
        projectId={projectId}
        teamId={teamId}
        workspaceId={workspaceId}
        epicId={epicId}
        epicName={epicName}
      />
    </div>
  );
}

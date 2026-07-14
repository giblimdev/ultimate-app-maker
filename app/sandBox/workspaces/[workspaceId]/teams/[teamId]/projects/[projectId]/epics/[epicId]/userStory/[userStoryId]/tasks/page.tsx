//app/workspaces/..../[userStoryId]/tasks/page.tsx

/*
path: "app/workqpaces/....../tasks/page.tsx",
    displayOrder: 1,
    role: "Page principale SSR des tâches",
    responsibilities: [
      "Charger les données initiales via Server Action getTasks",
      "Passer initialTasks à TaskPage",
    ],
    fonctionnement: "Server Component async. Point d'entrée du module tasks.",
    useby: ["Navigation principale (menu app)"],
    props: [],
    imports: ["getTasks (action)", "TaskPage"],
    exports: ["default"],
    sideEffects: [],
    status: "to-dev",
    note: "Page accessible depuis le menu principal.",
    type: "page",
*/
// import { getTasks } from "@/actions/task/getTasks";
// app/user-stories/[userStoryId]/tasks/page.tsx
import { getTasks } from "@/actions/task/getTasks";
import TaskPage from "@/components/task/TaskPage";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

interface TasksByUserStoryPageProps {
  params: Promise<{ userStoryId: string }>;
}

export default async function TasksByUserStoryPage({
  params,
}: TasksByUserStoryPageProps) {
  const { userStoryId } = await params;

  // 1. Authentification
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/auth/login");
  }

  // 2. Récupérer uniquement les tâches de la user story
  const tasks = await getTasks({ userStoryId });

  console.log(
    `[TasksByUserStoryPage] ${tasks.length} tâches chargées pour la user story ${userStoryId}`,
  );

  // 3. Rendu : on passe les tâches, et des listes vides pour userStories et users
  // (ces listes sont nécessaires pour le formulaire, mais elles seront peut-être chargées ailleurs)
  return <TaskPage initialTasks={tasks} userStories={[]} users={[]} />;
}

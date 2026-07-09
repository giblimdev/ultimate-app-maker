//

/*
 path: "app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/personas/page.tsx",
    displayOrder: 1,
    role: "Page SSR des personas d'un projet",
    responsibilities: [
      "Récupérer les paramètres d'URL : workspaceId, teamId, projectId",
      "Charger les données initiales via getPersonas (Server Action)",
      "Passer initialPersonas, projectId, teamId et workspaceId à PersonaPage",
    ],
    fonctionnement:
      "Server Component async. Point d'entrée du module Persona pour un projet donné.",
    useby: ["Liens internes / partage d'URL"],
    imports: ["getPersonas (action)", "PersonaPage"],
    sideEffects: [],
    exports: ["default"],
    status: "to-dev",
    note: "La route est dynamique : /workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/personas",
    type: "page",
    why: "Cette page est affichée quand l'utilisateur navigue vers les personas d'un projet spécifique.",
    dependsOn: ["getPersonas (action)", "PersonaPage (component)"],
    testStrategy:
      "Vérifier que la page charge les données et les passe à PersonaPage.",

*/
import { getPersonas } from "@/actions/persona/getPersonas";
import PersonaPage from "@/components/persona/PersonaPage";

interface PageProps {
  params: Promise<{
    workspaceId: string;
    teamId: string;
    projectId: string;
  }>;
}

/**
 * Page SSR des personas d'un projet.
 * Récupère les paramètres d'URL, charge les données initiales via getPersonas,
 * et passe les données et paramètres à PersonaPage (composant client).
 */
export default async function Page({ params }: PageProps) {
  const { workspaceId, teamId, projectId } = await params;

  // Charger les données initiales
  const initialPersonas = await getPersonas(projectId);

  return (
    <div>
      <h1>page Persona</h1>
      <PersonaPage
        initialPersonas={initialPersonas}
        projectId={projectId}
        teamId={teamId}
        workspaceId={workspaceId}
      />
    </div>
  );
}

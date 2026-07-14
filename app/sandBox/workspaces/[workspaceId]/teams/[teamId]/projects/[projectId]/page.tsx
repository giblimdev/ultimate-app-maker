// app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/page.tsx

// app/workspaces/[workspaceId]/teams/[teamId]/projects/[projectId]/page.tsx

import Link from "next/link";
import { Users, ListTodo, ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProjectPageProps {
  params: Promise<{
    workspaceId: string;
    teamId: string;
    projectId: string;
  }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  // 🔥 On déblaite la promesse params
  const { workspaceId, teamId, projectId } = await params;

  // 🔥 LOG des IDs reçus
  console.log("[ProjectPage (dashboard)] IDs reçus :", {
    workspaceId,
    teamId,
    projectId,
  });

  // Construction des URLs avec les IDs explicites (sans basePath)
  const sections = [
    {
      title: "Personas",
      description: "Gérez les personas utilisateurs du projet",
      icon: <Users className="h-8 w-8 text-blue-500" />,
      href: `/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/personas`,
      color: "border-blue-200 hover:border-blue-400",
    },
    {
      title: "Epics",
      description: "Organisez les fonctionnalités par épics",
      icon: <ListTodo className="h-8 w-8 text-purple-500" />,
      href: `/workspaces/${workspaceId}/teams/${teamId}/projects/${projectId}/epics`,
      color: "border-purple-200 hover:border-purple-400",
    },
    // Ajoutez d'autres modules ici
  ];

  // 🔥 LOG des URLs générées
  console.log("[ProjectPage (dashboard)] URLs générées :", {
    personas: sections[0].href,
    epics: sections[1].href,
  });

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Tableau de bord du projet
        </h1>
        <p className="text-muted-foreground mt-1">
          Accédez rapidement aux modules du projet
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section) => (
          <Card
            key={section.title}
            className={`transition-all duration-200 hover:shadow-lg border-2 ${section.color}`}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                {section.icon}
                <CardTitle>{section.title}</CardTitle>
              </div>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Cliquez sur le bouton ci-dessous pour accéder à la gestion des{" "}
                {section.title.toLowerCase()}.
              </p>
            </CardContent>
            <CardFooter>
              <Button asChild variant="default" className="w-full gap-2">
                <Link href={section.href}>
                  Accéder
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Button asChild variant="outline">
          <Link href={`/workspaces/${workspaceId}/teams/${teamId}/projects`}>
            ← Retour à la liste des projets
          </Link>
        </Button>
      </div>
    </div>
  );
}

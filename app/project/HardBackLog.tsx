import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket, Users, CheckCircle2 } from "lucide-react";

// --- Données extraites du backlog ---
const epicData = [
  {
    id: "epic-1",
    title: "Authentification & Gestion des Utilisateurs",
    icon: <Rocket className="h-5 w-5" />,
    userStories: [
      {
        id: "1.1",
        title:
          "En tant que visiteur, je veux pouvoir créer un compte et me connecter.",
        tasks: [
          {
            description: "Configurer Better-Auth avec l'adaptateur Prisma.",
            priority: "CRITICAL",
          },
          {
            description: "Créer la page de connexion (/auth/signin).",
            priority: "HIGH",
          },
          {
            description: "Créer la page d'inscription (/auth/register).",
            priority: "HIGH",
          },
          {
            description:
              "Développer le composant DisplayUser (bouton connexion/avatar).",
            priority: "MEDIUM",
          },
        ],
      },
      {
        id: "1.2",
        title: "En tant qu'utilisateur connecté, je veux gérer mon profil.",
        tasks: [
          {
            description: "Créer la page d'édition du profil (/user/profile).",
            priority: "LOW",
          },
          {
            description:
              "Permettre l'upload d'une image de profil (via UploadThing).",
            priority: "LOW",
          },
        ],
      },
    ],
  },
  {
    id: "epic-2",
    title: "Workspaces & Organisations (Team)",
    icon: <Users className="h-5 w-5" />,
    userStories: [
      {
        id: "2.1",
        title: "En tant que créateur, je veux instancier un Workspace racine.",
        tasks: [
          {
            description:
              "Créer la Server Action createTeam (gère le teamType: WORKSPACE).",
            priority: "CRITICAL",
          },
          {
            description:
              "Créer la page UI /workspace avec la vue arborescente.",
            priority: "HIGH",
          },
        ],
      },
      {
        id: "2.2",
        title:
          "En tant qu'Admin, je veux créer des sous-équipes (Fonctionnelles ou Organiques).",
        tasks: [
          {
            description:
              "Créer le formulaire TeamForm (avec sélection du parent et du teamType).",
            priority: "HIGH",
          },
          {
            description:
              "Implémenter le Drag & Drop pour changer le parentId d'une équipe.",
            priority: "MEDIUM",
          },
        ],
      },
      {
        id: "2.3",
        title: "En tant que Manager, je veux assigner des rôles aux membres.",
        tasks: [
          {
            description:
              "Créer le modèle de liaison UserTeam (avec enum TeamRole).",
            priority: "MEDIUM",
          },
          {
            description: "Créer l'UI d'invitation et de gestion des rôles.",
            priority: "LOW",
          },
        ],
      },
    ],
  },
  {
    id: "epic-3",
    title: "Gestion des Projets (Project)",
    icon: <CheckCircle2 className="h-5 w-5" />,
    userStories: [
      {
        id: "3.1",
        title:
          "En tant que Product Owner, je veux créer un projet pour une équipe.",
        tasks: [
          {
            description:
              "Créer la feature projects (Actions, Store Zustand, Composants).",
            priority: "CRITICAL",
          },
          {
            description: "Développer ProjectForm avec auto-génération de slug.",
            priority: "HIGH",
          },
        ],
      },
      {
        id: "3.2",
        title:
          "En tant que développeur, je veux organiser l'affichage de mes projets.",
        tasks: [
          {
            description:
              "Implémenter le toggle de vue (Carte vs Liste) dans ProjectView.",
            priority: "MEDIUM",
          },
          {
            description:
              "Implémenter le Drag & Drop pour réordonnancer (displayOrder).",
            priority: "MEDIUM",
          },
        ],
      },
      {
        id: "3.3",
        title:
          "En tant que Manager, je veux archiver ou mettre en brouillon un projet.",
        tasks: [
          {
            description:
              "Ajouter le changement de statut (DRAFT, ACTIVE, ARCHIVED) dans l'UI.",
            priority: "LOW",
          },
        ],
      },
    ],
  },
  {
    id: "epic-4",
    title: "Backlog & Board Scrum (ItemScrum)",
    icon: <Rocket className="h-5 w-5" />,
    userStories: [
      {
        id: "4.1",
        title:
          "En tant que PO, je veux structurer le besoin en Epic > US > Task.",
        tasks: [
          {
            description:
              "Développer ItemScrumManager (gestion de l'arbre hiérarchique).",
            priority: "CRITICAL",
          },
          {
            description: "Créer ItemForm avec filtrage dynamique des parents.",
            priority: "HIGH",
          },
          {
            description:
              'Implémenter le bouton "Ajouter enfant" au survol dans ItemTreeView.',
            priority: "HIGH",
          },
        ],
      },
      {
        id: "4.2",
        title:
          "En tant que développeur, je veux réorganiser les items par glisser-déposer.",
        tasks: [
          {
            description: "Créer la Server Action updateItemParent.",
            priority: "HIGH",
          },
          {
            description:
              "Rendre les nœuds du ItemTreeView draggable et droppable.",
            priority: "HIGH",
          },
          {
            description:
              "Gérer la mutation automatique du type (ex: si ça devient racine, ça devient EPIC).",
            priority: "HIGH",
          },
        ],
      },
      {
        id: "4.3",
        title:
          "En tant que développeur, je veux suivre l'avancement avec un Kanban.",
        tasks: [
          {
            description:
              "Développer ScrumBoard (Colonnes TODO, IN_PROGRESS, REVIEW, DONE).",
            priority: "MEDIUM",
          },
          {
            description:
              "Implémenter le DnD horizontal pour changer le status.",
            priority: "MEDIUM",
          },
        ],
      },
    ],
  },
  {
    id: "epic-5",
    title: "Architecture Technique & Artefacts (ProjectItemStack & File)",
    icon: <Rocket className="h-5 w-5" />,
    userStories: [
      {
        id: "5.1",
        title:
          "En tant que Tech Lead, je veux déclarer la stack technique d'un projet.",
        tasks: [
          {
            description:
              "Créer le CRUD ProjectItemStack (Nom, commande npm, userCase).",
            priority: "MEDIUM",
          },
        ],
      },
      {
        id: "5.2",
        title:
          "En tant que développeur, je veux cartographier les fichiers de mon app.",
        tasks: [
          {
            description:
              "Créer le CRUD ProjectItemFile (gestion FOLDER/FILE, parentId).",
            priority: "HIGH",
          },
          {
            description:
              "Développer l'UI 'Explorateur de fichiers' (arborescence type VS Code).",
            priority: "HIGH",
          },
        ],
      },
      {
        id: "5.3",
        title:
          "En tant que développeur, je veux lier un fichier de code à une tâche Scrum.",
        tasks: [
          {
            description: "Ajouter le champ itemScrumId dans ProjectItemFile.",
            priority: "HIGH",
          },
          {
            description:
              "Créer l'UI dans la tâche Scrum pour sélectionner les fichiers modifiés.",
            priority: "MEDIUM",
          },
        ],
      },
      {
        id: "5.4",
        title:
          "En tant que développeur, je veux que l'analyse du code soit automatique.",
        tasks: [
          {
            description: "Intégrer ts-morph pour parser les fichiers uploadés.",
            priority: "LOW",
          },
          {
            description:
              "Automatiser le remplissage de imports, exports et props (JSON).",
            priority: "LOW",
          },
        ],
      },
    ],
  },
  {
    id: "epic-6",
    title: "Galerie & Assets (Gallery)",
    icon: <Rocket className="h-5 w-5" />,
    userStories: [
      {
        id: "6.1",
        title: "En tant que Designer, je veux créer des galeries visuelles.",
        tasks: [
          {
            description: "Créer le CRUD Gallery (PUBLIC, PRIVATE, UNLISTED).",
            priority: "LOW",
          },
          {
            description: "Intégrer UploadThing pour l'upload de GalleryItem.",
            priority: "LOW",
          },
        ],
      },
      {
        id: "6.2",
        title:
          "En tant que Designer, je veux lier des maquettes aux User Stories.",
        tasks: [
          {
            description: "Créer une relation entre ItemScrum et GalleryItem.",
            priority: "LOW",
          },
        ],
      },
    ],
  },
];

// --- Fonction pour obtenir la couleur du badge selon la priorité ---
const getPriorityBadge = (priority: string) => {
  const variants: Record<
    string,
    {
      variant: "default" | "destructive" | "outline" | "secondary";
      className: string;
    }
  > = {
    CRITICAL: {
      variant: "destructive",
      className: "bg-red-600 hover:bg-red-700",
    },
    HIGH: {
      variant: "default",
      className: "bg-orange-500 hover:bg-orange-600",
    },
    MEDIUM: {
      variant: "secondary",
      className: "bg-yellow-500 text-yellow-900 hover:bg-yellow-600",
    },
    LOW: {
      variant: "outline",
      className: "border-blue-500 text-blue-600 hover:bg-blue-50",
    },
  };
  return variants[priority] || variants.LOW;
};

// --- Composant principal ---
export default function HardBackLog() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
          📋 Backlog du projet
        </h1>
        <p className="text-muted-foreground mt-1">
          Liste des EPIC, User Stories et tâches planifiées.
        </p>
      </div>

      <Accordion type="multiple" className="space-y-4">
        {epicData.map((epic) => (
          <AccordionItem
            key={epic.id}
            value={epic.id}
            className="border rounded-lg shadow-sm overflow-hidden bg-white dark:bg-gray-900"
          >
            <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-primary">{epic.icon}</span>
                <span className="text-lg font-semibold">
                  EPIC {epic.id.split("-")[1]} : {epic.title}
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4 pt-2 space-y-6">
              {epic.userStories.map((story) => (
                <Card
                  key={story.id}
                  className="border-l-4 border-l-primary shadow-none"
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>
                        US {story.id} – {story.title}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ul className="space-y-2">
                      {story.tasks.map((task, idx) => {
                        const badge = getPriorityBadge(task.priority);
                        return (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm p-2 rounded-md hover:bg-muted/50 transition-colors"
                          >
                            <CheckCircle2 className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                            <span className="flex-1">{task.description}</span>
                            <Badge
                              variant={badge.variant}
                              className={`ml-2 text-xs font-medium ${badge.className}`}
                            >
                              {task.priority}
                            </Badge>
                          </li>
                        );
                      })}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

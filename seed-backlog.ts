// seed-backlog.ts
import { ItemType, Priority } from "@/lib/generated/prisma/client";
import { generate } from "random-words"; // Si tu n'as pas cette lib, installe-la ou remplace par un random string
import prisma from "@/lib/prisma";

// Fonction pour générer un slug simple
const slugify = (text: string) =>
  text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 30) + `-${Math.random().toString(36).slice(2, 6)}`; // Ajout d'un suffixe aléatoire pour l'unicité

// Structure de données du Backlog
const backlogData = [
  {
    name: "Authentification & Gestion des Utilisateurs",
    type: "EPIC",
    priority: Priority.CRITICAL,
    children: [
      {
        name: "En tant que visiteur, je veux pouvoir créer un compte et me connecter.",
        type: "USERSTORY",
        priority: Priority.HIGH,
        children: [
          {
            name: "Configurer Better-Auth avec l'adaptateur Prisma.",
            type: "TASK",
            priority: Priority.CRITICAL,
          },
          {
            name: "Créer la page de connexion (/auth/signin).",
            type: "TASK",
            priority: Priority.HIGH,
          },
          {
            name: "Créer la page d'inscription (/auth/register).",
            type: "TASK",
            priority: Priority.HIGH,
          },
          {
            name: "Développer le composant DisplayUser (bouton connexion/avatar).",
            type: "TASK",
            priority: Priority.MEDIUM,
          },
        ],
      },
      {
        name: "En tant qu'utilisateur connecté, je veux gérer mon profil.",
        type: "USERSTORY",
        priority: Priority.LOW,
        children: [
          {
            name: "Créer la page d'édition du profil (/user/profile).",
            type: "TASK",
            priority: Priority.LOW,
          },
          {
            name: "Permettre l'upload d'une image de profil (via UploadThing).",
            type: "TASK",
            priority: Priority.LOW,
          },
        ],
      },
    ],
  },
  {
    name: "Workspaces & Organisations (Team)",
    type: "EPIC",
    priority: Priority.CRITICAL,
    children: [
      {
        name: "En tant que créateur, je veux instancier un Workspace racine.",
        type: "USERSTORY",
        priority: Priority.HIGH,
        children: [
          {
            name: "Créer la Server Action createTeam (gère le teamType: WORKSPACE).",
            type: "TASK",
            priority: Priority.CRITICAL,
          },
          {
            name: "Créer la page UI /workspace avec la vue arborescente.",
            type: "TASK",
            priority: Priority.HIGH,
          },
        ],
      },
      {
        name: "En tant qu'Admin, je veux créer des sous-équipes (Fonctionnelles ou Organiques).",
        type: "USERSTORY",
        priority: Priority.HIGH,
        children: [
          {
            name: "Créer le formulaire TeamForm (avec sélection du parent et du teamType).",
            type: "TASK",
            priority: Priority.HIGH,
          },
          {
            name: "Implémenter le Drag & Drop pour changer le parentId d'une équipe.",
            type: "TASK",
            priority: Priority.MEDIUM,
          },
        ],
      },
      {
        name: "En tant que Manager, je veux assigner des rôles aux membres.",
        type: "USERSTORY",
        priority: Priority.MEDIUM,
        children: [
          {
            name: "Créer le modèle de liaison UserTeam (avec enum TeamRole).",
            type: "TASK",
            priority: Priority.MEDIUM,
          },
          {
            name: "Créer l'UI d'invitation et de gestion des rôles.",
            type: "TASK",
            priority: Priority.LOW,
          },
        ],
      },
    ],
  },
  {
    name: "Gestion des Projets (Project)",
    type: "EPIC",
    priority: Priority.CRITICAL,
    children: [
      {
        name: "En tant que Product Owner, je veux créer un projet pour une équipe.",
        type: "USERSTORY",
        priority: Priority.HIGH,
        children: [
          {
            name: "Créer la feature projects (Actions, Store Zustand, Composants).",
            type: "TASK",
            priority: Priority.CRITICAL,
          },
          {
            name: "Développer ProjectForm avec auto-génération de slug.",
            type: "TASK",
            priority: Priority.HIGH,
          },
        ],
      },
      {
        name: "En tant que développeur, je veux organiser l'affichage de mes projets.",
        type: "USERSTORY",
        priority: Priority.MEDIUM,
        children: [
          {
            name: "Implémenter le toggle de vue (Carte vs Liste) dans ProjectView.",
            type: "TASK",
            priority: Priority.MEDIUM,
          },
          {
            name: "Implémenter le Drag & Drop pour réordonnancer (displayOrder).",
            type: "TASK",
            priority: Priority.MEDIUM,
          },
        ],
      },
      {
        name: "En tant que Manager, je veux archiver ou mettre en brouillon un projet.",
        type: "USERSTORY",
        priority: Priority.LOW,
        children: [
          {
            name: "Ajouter le changement de statut (DRAFT, ACTIVE, ARCHIVED) dans l'UI.",
            type: "TASK",
            priority: Priority.LOW,
          },
        ],
      },
    ],
  },
  {
    name: "Backlog & Board Scrum (ItemScrum)",
    type: "EPIC",
    priority: Priority.CRITICAL,
    children: [
      {
        name: "En tant que PO, je veux structurer le besoin en Epic > US > Task.",
        type: "USERSTORY",
        priority: Priority.HIGH,
        children: [
          {
            name: "Développer ItemScrumManager (gestion de l'arbre hiérarchique).",
            type: "TASK",
            priority: Priority.CRITICAL,
          },
          {
            name: "Créer ItemForm avec filtrage dynamique des parents.",
            type: "TASK",
            priority: Priority.HIGH,
          },
          {
            name: "Implémenter le bouton Ajouter enfant au survol dans ItemTreeView.",
            type: "TASK",
            priority: Priority.HIGH,
          },
        ],
      },
      {
        name: "En tant que développeur, je veux réorganiser les items par glisser-déposer.",
        type: "USERSTORY",
        priority: Priority.HIGH,
        children: [
          {
            name: "Créer la Server Action updateItemParent.",
            type: "TASK",
            priority: Priority.HIGH,
          },
          {
            name: "Rendre les nœuds du ItemTreeView draggable et droppable.",
            type: "TASK",
            priority: Priority.HIGH,
          },
          {
            name: "Gérer la mutation automatique du type (ex: si ça devient racine, ça devient EPIC).",
            type: "TASK",
            priority: Priority.HIGH,
          },
        ],
      },
      {
        name: "En tant que développeur, je veux suivre l'avancement avec un Kanban.",
        type: "USERSTORY",
        priority: Priority.MEDIUM,
        children: [
          {
            name: "Développer ScrumBoard (Colonnes TODO, IN_PROGRESS, REVIEW, DONE).",
            type: "TASK",
            priority: Priority.MEDIUM,
          },
          {
            name: "Implémenter le DnD horizontal pour changer le status.",
            type: "TASK",
            priority: Priority.MEDIUM,
          },
        ],
      },
    ],
  },
  {
    name: "Architecture Technique & Artefacts (ProjectItemStack & File)",
    type: "EPIC",
    priority: Priority.MEDIUM,
    children: [
      {
        name: "En tant que Tech Lead, je veux déclarer la stack technique d'un projet.",
        type: "USERSTORY",
        priority: Priority.MEDIUM,
        children: [
          {
            name: "Créer le CRUD ProjectItemStack (Nom, commande npm, userCase).",
            type: "TASK",
            priority: Priority.MEDIUM,
          },
        ],
      },
      {
        name: "En tant que développeur, je veux cartographier les fichiers de mon app.",
        type: "USERSTORY",
        priority: Priority.HIGH,
        children: [
          {
            name: "Créer le CRUD ProjectItemFile (gestion FOLDER/FILE, parentId).",
            type: "TASK",
            priority: Priority.HIGH,
          },
          {
            name: "Développer l'UI Explorateur de fichiers (arborescence type VS Code).",
            type: "TASK",
            priority: Priority.HIGH,
          },
        ],
      },
      {
        name: "En tant que développeur, je veux lier un fichier de code à une tâche Scrum.",
        type: "USERSTORY",
        priority: Priority.HIGH,
        children: [
          {
            name: "Ajouter le champ itemScrumId dans ProjectItemFile.",
            type: "TASK",
            priority: Priority.HIGH,
          },
          {
            name: "Créer l'UI dans la tâche Scrum pour sélectionner les fichiers modifiés.",
            type: "TASK",
            priority: Priority.MEDIUM,
          },
        ],
      },
      {
        name: "En tant que développeur, je veux que l'analyse du code soit automatique.",
        type: "USERSTORY",
        priority: Priority.LOW,
        children: [
          {
            name: "Intégrer ts-morph pour parser les fichiers uploadés.",
            type: "TASK",
            priority: Priority.LOW,
          },
          {
            name: "Automatiser le remplissage de imports, exports et props (JSON).",
            type: "TASK",
            priority: Priority.LOW,
          },
        ],
      },
    ],
  },
  {
    name: "Galerie & Assets (Gallery)",
    type: "EPIC",
    priority: Priority.LOW,
    children: [
      {
        name: "En tant que Designer, je veux créer des galeries visuelles.",
        type: "USERSTORY",
        priority: Priority.LOW,
        children: [
          {
            name: "Créer le CRUD Gallery (PUBLIC, PRIVATE, UNLISTED).",
            type: "TASK",
            priority: Priority.LOW,
          },
          {
            name: "Intégrer UploadThing pour l'upload de GalleryItem.",
            type: "TASK",
            priority: Priority.LOW,
          },
        ],
      },
      {
        name: "En tant que Designer, je veux lier des maquettes aux User Stories.",
        type: "USERSTORY",
        priority: Priority.LOW,
        children: [
          {
            name: "Créer une relation entre ItemScrum et GalleryItem.",
            type: "TASK",
            priority: Priority.LOW,
          },
        ],
      },
    ],
  },
];

// Fonction récursive pour créer les items
async function createItems(
  items: any[],
  projectId: string,
  creatorId: string,
  parentId: string | null = null,
) {
  for (const item of items) {
    const createdItem = await prisma.itemScrum.create({
      data: {
        name: item.name,
        type: item.type as ItemType,
        priority: item.priority as Priority,
        slug: slugify(item.name),
        projectId,
        creatorId,
        parentId,
        presona: [], // Champ requis par ton schéma
        status: "TODO",
        displayOrder: 0,
      },
    });

    if (item.children && item.children.length > 0) {
      await createItems(item.children, projectId, creatorId, createdItem.id);
    }
  }
}

async function main() {
  console.log("Démarrage du seed du backlog...");

  // 1. Trouver le premier utilisateur
  const user = await prisma.user.findFirst();
  if (!user) {
    throw new Error(
      "Aucun utilisateur trouvé dans la base de données. Crée un compte d'abord !",
    );
  }

  // 2. Trouver ou créer un projet
  let project = await prisma.project.findFirst();
  if (!project) {
    console.log(
      "Aucun projet trouvé, création du projet 'Ultimate App Maker'...",
    );
    let team = await prisma.team.findFirst();
    if (!team) {
      team = await prisma.team.create({
        data: {
          name: "Workspace Racine",
          slug: "workspace-racine",
          teamType: "WORKSPACE",
          creatorId: user.id,
        },
      });
    }
    project = await prisma.project.create({
      data: {
        name: "Ultimate App Maker",
        slug: "ultimate-app-maker",
        description: "Le développement de l'application elle-même.",
        teamId: team.id,
        creatorId: user.id,
        status: "ACTIVE",
      },
    });
  }

  console.log(`Seed attaché au projet : ${project.name} (${project.id})`);

  // 3. Insérer la hiérarchie
  await createItems(backlogData, project.id, user.id);

  console.log("✅ Seed du backlog terminé avec succès !");
}

main()
  .catch((e) => {
    console.error("Erreur pendant le seed :", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

//
/*
1. Le Flux Utilisateur (User Flow)
Le déclencheur : Sur la page du projet, dans l'arborescence (ItemTreeView), l'utilisateur survole une Task ou une User Story.
L'action : Un petit bouton "Lier du code" (icône FilePlus) apparaît à côté du bouton "Éditer".
L'ouverture : L'utilisateur clique dessus. Un modal s'ouvre, pré-rempli avec l'ID de l'ItemScrum concerné (champ caché ou affiché en lecture seule).
La saisie : L'utilisateur a deux choix dans ce modal (comme pour l'ItemScrum) :
Mode Formulaire : Remplir manuellement (Nom, Chemin, Type Fichier/Dossier, Catégorie...).
Mode JSON : Coller un tableau de fichiers (idéal si l'IA ou un script a généré l'arborescence).
La sauvegarde : Les fichiers sont créés en DB avec le itemScrumId lié. L'UI met à jour l'ItemScrum pour afficher une petite icône "Paperclip" indiquant que du code est attaché.
2. L'Architecture des Fichiers
Comme pour les autres fonctionnalités, on isole la feature dans src/features/ :

+ app/file/page.tsx



src/
├── app/
│   └── file/
│       └── page.tsx                 # 1. Point d'entrée (Server Component)
├── features/
│   └── files/                       # La feature entière
│       ├── actions/
│       │   └── file-actions.ts      # 2. Logique serveur (CRUD Safe Actions)
│       ├── hooks/
│       │   └── use-file-store.ts    # 3. État local Zustand (DnD, Tri)
│       └── components/
│           ├── file-manager.tsx     # 4. Vue principale (Client Component)
│           ├── file-tree-view.tsx   # 5. Vue arborescente (Dossiers/Fichiers)
│           └── file-form.tsx        # 6. Formulaire Création/Édition (Déjà créé)
*/
// src/app/file/page.tsx
import prisma from "@/lib/prisma";
import { FileManager } from "@/features/files/components/file-manager";
import DisplayUser from "@/components/common/DisplayUser";
import ProjectItemFileDoc from "./FileJSON";

export const dynamic = "force-dynamic"; // Désactive le rendu statique

export default async function FilesPage() {
  // 1. Récupérer tous les fichiers (on peut filtrer par projet plus tard)
  // On inclut l'itemScrum lié pour afficher un badge "Lié à: [Nom tâche]"
  const files = await prisma.projectItemFile.findMany({
    include: {
      itemScrum: {
        select: { name: true },
      },
    },
    orderBy: { name: "asc" },
  });

  // 2. Sérialisation des dates
  const serializedFiles = files.map((file) => ({
    ...file,
    createdAt: file.createdAt.toISOString(),
    updatedAt: file.updatedAt.toISOString(),
  }));

  return (
    <main className="container mx-auto p-4 md:p-8 space-y-8">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Explorateur de Fichiers & Artefacts
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Gérez l'arborescence technique de vos projets (Dossiers, Composants,
            Hooks...).
          </p>
        </div>
        <div className="flex-shrink-0">
          <DisplayUser />
        </div>
      </header>

      <section>
        <FileManager initialFiles={serializedFiles as any} />
      </section>
      <section>
        <ProjectItemFileDoc />
      </section>
    </main>
  );
}
/*

model ProjectItemFile {
  id           String        @id @default(cuid())
  name         String // Nom du fichier ou dossier (ex: "useCart.ts")
  type         FileType //  FILE | FOLDER
  categoryFile FileCategory?
  fileType     String? // ex: "TS", "TSX", "JS", "CSS" (nineType dans ton brouillon)
  package      String? // définir à quelle entité appartient le fichier (similaire a useBy)
  path         String // Chemin complet (ex: "src/features/cart/")
  script       String?
  description  String?
  displayOrder Int           @default(0)
  role         String?
  functioning  String?

  imports String[] @default([])
  exports String[] @default([])
  props   Json? // Pour les artefactes (props des composants, args des hooks)
  usedBy  String[] @default([]) // Liste des IDs ou chemins qui utilisent ce fichier
  notes   String?

  // Hiérarchie (Dossiers / Fichiers)
  parentId String?
  parent   ProjectItemFile?  @relation("FileHierarchy", fields: [parentId], references: [id], onDelete: SetNull)
  children ProjectItemFile[] @relation("FileHierarchy")

  // Lien à la Stack technique
  stackId String?
  stack   ProjectItemStack? @relation(fields: [stackId], references: [id], onDelete: SetNull)

  // Lien optionnel à une tâche Scrum (ItemScrum)
  itemScrumId String?
  itemScrum   ItemScrum? @relation(fields: [itemScrumId], references: [id], onDelete: SetNull)

  creatorId String

  creator User @relation(fields: [creatorId], references: [id], onDelete: Cascade)

  isActive                Boolean                  @default(true)
  createdAt               DateTime                 @default(now())
  updatedAt               DateTime                 @updatedAt
  projectItemFileContents ProjectItemFileContent[]

  @@index([stackId])
  @@index([itemScrumId])
  @@index([parentId])
}



*/

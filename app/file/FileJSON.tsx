/*
Tu es un expert en architecture logicielle Next.js, TypeScript et Prisma. 
Ton objectif est d'analyser le contexte 
et de générer un bloc de commentaire de documentation très structuré à placer tout en haut du fichier.

Voici les règles de formatage STRICTES à respecter pour le commentaire :
//@/[path]
/*
  path :         [Le chemin du fichier, ex: /features/item-scrum/actions/item-scrum-actions.ts]
  description :  [Une description courte et claire de ce que fait le fichier]
  role :         [Le rôle du fichier dans l'application : Composant UI, Server Action, Store Zustand, Page Serveur, etc.]
  functioning :  [Explication technique de comment ça fonctionne sous le capot : quels hooks, quels patterns, quelles logiques]
  package :      [Le nom du module ou de la feature, ex: item-scrum, projects, persona]
  imports :
  - [Liste précise des imports pertinents, librairies et composants]
  - [...]
  
  exports : 
  - [Liste des exports du fichier]
  - [...]
  
  props  : 
  - [Liste des props ou paramètres, avec leur type et leur utilité. Si aucun, précise "Aucune".]
  - [...]
  
  usedBy :  
  - [Où ce fichier est utilisé dans l'application (quels composants/pages l'appellent)]
  - [...]
  
  notes :   
  - [Notes techniques importantes, avertissements, dépendances, ou comportements spécifiques (ex: gestion d'erreur, optimistic UI, etc.)]
  - [...]
*/
/*


*/

import React from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import oneDark from "react-syntax-highlighter/dist/esm/styles/prism/one-dark";

const fields = [
  {
    name: "id",
    type: "String @id @default(cuid())",
    description: "Identifiant unique du fichier ou dossier",
  },
  {
    name: "name",
    type: "String",
    description: "Nom du fichier ou du dossier (ex: useCart.ts)",
  },
  {
    name: "type",
    type: "FileType",
    description: "Type : FILE | FOLDER",
  },
  {
    name: "categoryFile",
    type: "FileCategory?",
    description:
      "Catégorie du fichier (PAGE, COMPONENT, HOOK, etc.) (optionnel)",
  },
  {
    name: "fileType",
    type: "String?",
    description: "Extension / langage (TS, TSX, JS, CSS, etc.)",
  },
  {
    name: "package",
    type: "String?",
    description: "Package ou entité auquel appartient le fichier",
  },
  {
    name: "path",
    type: "String",
    description: "Chemin complet dans le projet",
  },
  {
    name: "description",
    type: "String?",
    description: "Description courte du fichier",
  },
  {
    name: "displayOrder",
    type: "Int @default(0)",
    description: "Ordre d'affichage dans l'explorateur de fichiers",
  },
  {
    name: "role",
    type: "String?",
    description:
      "Rôle technique du fichier (ex: Middleware d'authentification)",
  },
  {
    name: "functioning",
    type: "String?",
    description:
      "Explication détaillée du fonctionnement de la logique interne",
  },
  {
    name: "imports",
    type: "String[]",
    description:
      "Liste des imports détectés dans le fichier (remplissable via ts-morph)",
  },
  {
    name: "exports",
    type: "String[]",
    description: "Liste des exports du fichier",
  },
  {
    name: "props",
    type: "Json?",
    description:
      "Props des composants ou arguments des hooks (stockés en JSON)",
  },
  {
    name: "usedBy",
    type: "String[]",
    description:
      "Liste des IDs ou chemins qui utilisent ce fichier (analyse d'impact)",
  },
  {
    name: "notes",
    type: "String?",
    description: "Notes additionnelles, avertissements ou TODOs techniques",
  },
  {
    name: "parentId / parent / children",
    type: "Relation",
    description: "Hiérarchie des dossiers et fichiers (auto-référence)",
  },
  {
    name: "stackId / stack",
    type: "Relation",
    description: "Lien vers la stack technique utilisée (ProjectItemStack)",
  },
  {
    name: "itemScrumId / itemScrum",
    type: "Relation",
    description: "Lien optionnel vers une tâche Scrum (ItemScrum)",
  },
  {
    name: "creatorId / creator",
    type: "Relation",
    description: "Utilisateur ayant créé ou importé ce fichier",
  },
  {
    name: "isActive",
    type: "String?",
    description:
      "Statut actif du fichier (peut être utilisé pour du soft-delete ou un statut custom)",
  },
  {
    name: "projectItemFileContents",
    type: "Relation[]",
    description:
      "Historique des versions du contenu du fichier (ProjectItemFileContent)",
  },
];

export default function ProjectItemFileDoc() {
  return (
    <div className="max-w-5xl mx-auto p-8 space-y-10">
      <div>
        <h1 className="text-4xl font-bold mb-2">ProjectItemFile</h1>
        <p className="text-gray-400 text-lg">
          Modèle Prisma pour gérer les fichiers, dossiers et artefacts de code
          dans un projet
        </p>
      </div>

      {/* Schema Prisma */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">📋 Prisma Schema</h2>
        <SyntaxHighlighter
          language="prisma"
          style={oneDark}
          className="rounded-2xl !bg-[#1a1a1a] text-sm"
          showLineNumbers
        >
          {`model ProjectItemFile {
  id           String        @id @default(cuid())
  name         String // Nom du fichier ou dossier (ex: "useCart.ts")
  type         FileType //  FILE | FOLDER
  categoryFile FileCategory?
  fileType     String? // ex: "TS", "TSX", "JS", "CSS" (nineType dans ton brouillon)
  package      String? // définir à quelle entité appartient le fichier (similaire a useBy)
  path         String // Chemin complet (ex: "src/features/cart/")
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

  isActive                String?
  createdAt               DateTime                 @default(now())
  updatedAt               DateTime                 @updatedAt
  projectItemFileContents ProjectItemFileContent[]

  @@index([stackId])
  @@index([itemScrumId])
  @@index([parentId])
}`}
        </SyntaxHighlighter>
      </section>

      {/* Explication des champs */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">
          🔍 Explication détaillée des champs
        </h2>

        <div className="grid gap-5">
          {fields.map((field, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center gap-4 flex-wrap">
                <code className="bg-zinc-800 px-3 py-1 rounded-lg text-blue-400 font-mono">
                  {field.name}
                </code>
                <span className="text-zinc-400 font-mono text-sm">
                  {field.type}
                </span>
              </div>
              <p className="mt-3 text-zinc-300 leading-relaxed">
                {field.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

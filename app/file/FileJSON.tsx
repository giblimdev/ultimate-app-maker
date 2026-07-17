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
    description: "Catégorie du fichier (optionnel)",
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
    name: "script",
    type: "String?",
    description: "Contenu du fichier (code source)",
  },
  {
    name: "description",
    type: "String?",
    description: "Description du fichier",
  },
  {
    name: "imports",
    type: "String[]",
    description: "Liste des imports détectés dans le fichier",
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
    description: "Liste des fichiers qui utilisent celui-ci",
  },
  {
    name: "parentId / parent / children",
    type: "Relation",
    description: "Hiérarchie des dossiers et fichiers",
  },
  {
    name: "stack",
    type: "Relation",
    description: "Lien vers la stack technique utilisée",
  },
  {
    name: "itemScrum",
    type: "Relation",
    description: "Lien optionnel vers une tâche Scrum",
  },
];

export default function ProjectItemFileDoc() {
  return (
    <div className="max-w-5xl mx-auto p-8 space-y-10">
      <div>
        <h1 className="text-4xl font-bold mb-2">ProjectItemFile</h1>
        <p className="text-gray-400 text-lg">
          Modèle Prisma pour gérer les fichiers et dossiers dans un projet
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
  name         String
  type         FileType
  categoryFile FileCategory?
  fileType     String?
  package      String?
  path         String
  script       String?
  description  String?
  displayOrder Int           @default(0)
  role         String?
  functioning  String?

  imports      String[]      @default([])
  exports      String[]      @default([])
  props        Json?
  usedBy       String[]      @default([])
  notes        String?

  // Hiérarchie
  parentId     String?
  parent       ProjectItemFile?  @relation("FileHierarchy", fields: [parentId], references: [id], onDelete: SetNull)
  children     ProjectItemFile[] @relation("FileHierarchy")

  // Relations
  stackId      String?
  stack        ProjectItemStack? @relation(fields: [stackId], references: [id], onDelete: SetNull)

  itemScrumId  String?
  itemScrum    ItemScrum?        @relation(fields: [itemScrumId], references: [id], onDelete: SetNull)

  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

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
              <div className="flex items-center gap-4">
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

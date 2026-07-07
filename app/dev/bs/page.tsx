//app/dev/bs/page.tsx

import React from "react";
import Image from "next/image";

function Page() {
  return (
    <main className="mx-auto max-w-7xl space-y-10 p-8">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold">
          API Prisma Générique Multi-Table avec Next.js App Router
        </h1>

        <p className="text-lg text-zinc-700">
          Construire une API CRUD dynamique avec Prisma dans Next.js peut être
          extrêmement puissant, mais aussi dangereux si l’architecture est trop
          permissive.
        </p>
      </header>

      <section className="space-y-4 rounded-2xl border p-6">
        <h2 className="text-2xl font-semibold">TanStack Table c’est quoi ?</h2>
        <section className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-start gap-6">
            <Image
              src="/images/neo.png"
              alt="Neo"
              width={120}
              height={120}
              className="rounded-full border"
              priority
            />

            <div className="flex-1 space-y-4">
              <div>
                <h3 className="text-2xl font-bold">Neo</h3>

                <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                  Official System Account
                </span>
              </div>

              <blockquote className="border-l-4 pl-4 italic text-muted-foreground">
                "Every great project starts with a template."
              </blockquote>

              <div className="grid gap-2 sm:grid-cols-2">
                <div>
                  <span className="font-semibold">Username</span>
                  <p>neo</p>
                </div>

                <div>
                  <span className="font-semibold">Email</span>
                  <p>neo@system.local</p>
                </div>

                <div>
                  <span className="font-semibold">Role</span>
                  <p>SYSTEM</p>
                </div>

                <div>
                  <span className="font-semibold">Status</span>
                  <p>Official</p>
                </div>
              </div>

              <div>
                <h4 className="mb-2 font-semibold">Neo provides</h4>

                <ul className="grid gap-2 sm:grid-cols-2">
                  <li>🚀 Project Templates</li>
                  <li>📦 Workspace Templates</li>
                  <li>📄 Schema Templates</li>
                  <li>🧩 Official Components</li>
                  <li>📚 Documentation</li>
                  <li>🤖 AI Prompts</li>
                </ul>
              </div>

              <div className="rounded-lg bg-muted p-4 text-sm">
                <p className="font-semibold">Favorite Quotes</p>

                <ul className="mt-2 space-y-1 italic text-muted-foreground">
                  <li>"I know templates."</li>
                  <li>"Welcome to the real project."</li>
                  <li>"Every great project starts somewhere."</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <p>
          TanStack Table est une bibliothèque de table avancée pour React. Elle
          fournit une architecture headless permettant de construire des tables
          hautement personnalisables avec :
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>tri des colonnes</li>
          <li>pagination</li>
          <li>filtrage</li>
          <li>recherche</li>
          <li>groupement</li>
          <li>virtualisation</li>
          <li>sélection de lignes</li>
          <li>édition inline</li>
        </ul>

        <p>
          Contrairement aux bibliothèques classiques, TanStack Table ne fournit
          presque aucun style visuel. Elle fournit uniquement la logique et te
          laisse construire ton UI avec Shadcn UI, TailwindCSS ou Radix.
        </p>
      </section>

      <section className="space-y-6 rounded-2xl border p-6">
        <h2 className="text-3xl font-bold">
          API Générique “Multi-Table” avec Prisma
        </h2>

        <p>
          Oui, tu peux faire une API générique multi-table avec Prisma dans un
          projet Next.js App Router.
        </p>

        <p>
          Mais une route totalement permissive où le client choisit librement la
          table et les champs à modifier est extrêmement dangereuse.
        </p>

        <div className="rounded-xl border border-red-500/40 bg-red-500/5 p-5">
          <h3 className="mb-3 text-xl font-semibold text-red-600">
            Risques majeurs
          </h3>

          <ul className="list-disc space-y-2 pl-6">
            <li>escalade de privilèges</li>
            <li>modification de tables sensibles</li>
            <li>bypass des validations métier</li>
            <li>injection logique</li>
            <li>corruption des données</li>
            <li>suppression involontaire</li>
          </ul>
        </div>

        <p>
          Avec Prisma, il faut toujours garder un contrôle serveur même dans une
          architecture dynamique.
        </p>
      </section>

      <section className="space-y-5 rounded-2xl border p-6">
        <h2 className="text-2xl font-bold">Bonne approche</h2>

        <ul className="list-disc space-y-2 pl-6">
          <li>récupérer les modèles Prisma autorisés</li>
          <li>mapper dynamiquement vers prisma[model]</li>
          <li>valider les données avec Zod</li>
          <li>filtrer les opérations autorisées</li>
          <li>typer automatiquement côté TypeScript</li>
        </ul>
      </section>

      <section className="space-y-5 rounded-2xl border p-6">
        <h2 className="text-2xl font-bold">Architecture recommandée</h2>

        <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`app/
 └── api/
      └── db/
           └── route.ts

lib/
 ├── prisma.ts
 ├── model-map.ts
 └── validators/`}
        </pre>
      </section>

      <section className="space-y-5 rounded-2xl border p-6">
        <h2 className="text-2xl font-bold">Prisma Client</h2>

        <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["query", "error", "warn"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}`}
        </pre>
      </section>

      <section className="space-y-5 rounded-2xl border p-6">
        <h2 className="text-2xl font-bold">Route API Générique</h2>

        <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const allowedModels = [
  "user",
  "post",
  "project",
] as const;

type AllowedModel = (typeof allowedModels)[number];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      model,
      action,
      data,
      where,
      select,
      include,
    } = body;

    if (!allowedModels.includes(model)) {
      return NextResponse.json(
        { error: "Model not allowed" },
        { status: 403 }
      );
    }

    const modelClient = prisma[model as AllowedModel] as any;

    switch (action) {
      case "create":
        return NextResponse.json(
          await modelClient.create({
            data,
            select,
            include,
          })
        );

      case "update":
        return NextResponse.json(
          await modelClient.update({
            where,
            data,
            select,
            include,
          })
        );

      case "findMany":
        return NextResponse.json(
          await modelClient.findMany({
            where,
            select,
            include,
          })
        );

      case "delete":
        return NextResponse.json(
          await modelClient.delete({
            where,
          })
        );

      default:
        return NextResponse.json(
          { error: "Invalid action" },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}`}
        </pre>
      </section>

      <section className="space-y-5 rounded-2xl border p-6">
        <h2 className="text-2xl font-bold">Exemple côté client</h2>

        <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`await fetch("/api/db", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "post",
    action: "create",
    data: {
      title: "Hello",
      content: "World",
    },
  }),
});`}
        </pre>
      </section>

      <section className="space-y-5 rounded-2xl border p-6">
        <h2 className="text-2xl font-bold">Le vrai problème : le typage</h2>

        <p>Le problème majeur d’une API ultra dynamique est que :</p>

        <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`prisma[model]`}
        </pre>

        <p>fait perdre énormément de typage TypeScript.</p>
      </section>

      <section className="space-y-5 rounded-2xl border p-6">
        <h2 className="text-2xl font-bold">Prisma.TypeMap</h2>

        <p>Prisma expose un type interne extrêmement puissant :</p>

        <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`Prisma.TypeMap`}
        </pre>

        <p>Exemple :</p>

        <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`import { Prisma } from "@prisma/client";

type PrismaModels = keyof Prisma.TypeMap["model"];`}
        </pre>

        <p>Tu récupères automatiquement tous les modèles Prisma.</p>
      </section>

      <section className="space-y-5 rounded-2xl border p-6">
        <h2 className="text-2xl font-bold">Génération automatique des types</h2>

        <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`import { Prisma } from "@prisma/client";

type ModelName = keyof Prisma.TypeMap["model"];

type CreateInput<T extends ModelName> =
  Prisma.TypeMap["model"][T]["operations"]["create"]["args"]["data"];`}
        </pre>

        <p>Exemple :</p>

        <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`type PostCreate = CreateInput<"Post">`}
        </pre>
      </section>

      <section className="space-y-5 rounded-2xl border p-6">
        <h2 className="text-2xl font-bold">Validation Zod</h2>

        <p>
          TypeScript ne sécurise pas le runtime. Le client peut toujours envoyer
          n’importe quoi.
        </p>

        <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`npm install zod`}
        </pre>

        <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`const schema = z.object({
  title: z.string(),
});`}
        </pre>
      </section>

      <section className="space-y-5 rounded-2xl border p-6">
        <h2 className="text-2xl font-bold">Recommandation moderne Next.js</h2>

        <ul className="list-disc space-y-2 pl-6">
          <li>Next.js App Router</li>
          <li>Prisma</li>
          <li>Zod</li>
          <li>Better Auth</li>
          <li>Server Actions</li>
        </ul>

        <p>Utilise les API Routes uniquement pour :</p>

        <ul className="list-disc space-y-2 pl-6">
          <li>mobile</li>
          <li>webhook</li>
          <li>websocket</li>
          <li>IA</li>
          <li>multi-client</li>
          <li>API externe</li>
        </ul>
      </section>

      <section className="space-y-5 rounded-2xl border p-6">
        <h2 className="text-2xl font-bold">Server Actions</h2>

        <p>
          Si ton frontend est dans le même projet Next.js, les Server Actions
          sont souvent meilleures qu’une API CRUD générique.
        </p>

        <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`"use server";

export async function createPost(data: FormData) {
  return prisma.post.create({
    data: {
      title: data.get("title") as string,
    },
  });
}`}
        </pre>

        <ul className="list-disc space-y-2 pl-6">
          <li>typage complet</li>
          <li>sécurité</li>
          <li>pas de fetch inutile</li>
          <li>accès Prisma direct</li>
        </ul>
      </section>

      <section className="space-y-5 rounded-2xl border p-6">
        <h2 className="text-2xl font-bold">Conclusion</h2>

        <p>Oui, tu peux faire une route générique Prisma dynamique.</p>

        <p>Mais en production il faut :</p>

        <ul className="list-disc space-y-2 pl-6">
          <li>une whitelist des modèles</li>
          <li>une whitelist des opérations</li>
          <li>Zod pour la validation runtime</li>
          <li>Prisma.TypeMap pour le typage dynamique</li>
          <li>des permissions serveur strictes</li>
        </ul>

        <p>
          La meilleure approche moderne avec Next.js App Router est souvent :
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>Server Actions pour le CRUD interne</li>
          <li>API typées ciblées pour le reste</li>
          <li>Prisma TypeMap pour les types automatiques</li>
          <li>Zod pour la sécurité runtime</li>
        </ul>
      </section>
      <section className="space-y-5 rounded-2xl border p-6">
        Voici une explication claire et détaillée de la structure que je t’ai
        proposée : C’est quoi un bon projet informatique / UX dans un portfolio
        ?C’est une présentation complète d’un projet qui montre non seulement ce
        que tu as designé, mais aussi comment tu as réfléchi, les problèmes que
        tu as résolus et l’impact obtenu.Voici l’explication de chaque partie
        :1. Informations Généralestitle : Nom du projet (ex: Nova Banking)
        subtitle : Petite phrase d’accroche (ex: "La banque qui rend la finance
        fun") category : Type de projet (mobile, web, dashboard, saas…) status :
        Statut (terminé, en cours, concept) year : Année de réalisation slug :
        Version simplifiée du titre pour l’URL (nova-banking) 2. Présentation
        (Presentation)description : Courte description (1 à 2 lignes) → ce qu’on
        voit en premier longDescription : Description plus longue et détaillée
        problem : Quel est le problème que le projet cherche à résoudre ?
        solution : Comment tu as résolu ce problème ? objectives : Les objectifs
        principaux du projet 3. FeatureskeyFeatures : Liste des fonctionnalités
        principales du produit. Exemple :Transfert d’argent en 3 secondes Budget
        intelligent avec IA Carte virtuelle instantanée 4. User StoriesC’est une
        façon très professionnelle d’écrire les besoins des utilisateurs.Format
        classique :En tant que [type d’utilisateur], je veux [action], afin de
        [bénéfice] Exemple :En tant qu’étudiant, je veux voir mes dépenses par
        catégorie pour mieux gérer mon budget. 5. Stack / Outilstools : Outils
        de design (Figma, FigJam, Principle, Adobe XD, Framer, Maze…) techStack
        : Si le projet a été développé (React, Next.js, Node.js, Firebase…) 6.
        Contexte & Rôlerole : Ton rôle (Lead UX/UI Designer, Product Designer,
        etc.) duration : Combien de temps a duré le projet (8 semaines, 3 mois…)
        teamSize : Taille de l’équipe 7. Médias & Visuelsimage : Image
        principale (hero) gallery : Plusieurs captures d’écran (très important
        !) thumbnail : Petite image pour les cartes 8. Résultats & Liensresults
        : Les résultats chiffrés (très important pour les
        recruteurs)"Satisfaction utilisateur : 94%" "Temps d’onboarding réduit
        de 70%" liveUrl, figmaUrl, behanceUrl : Liens vers le projet
      </section>
    </main>
  );
}

export default Page;

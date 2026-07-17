//@/app/page.tsx

/*
affiche systematiquement //@/[path]
affiche et met à jour la description loes de la creation / modification du fichier

*/
/*
  path :         /app/page.tsx
  description :  Page d'accueil (Landing Page) de l'application Ultimate App Maker.
  role :         Composant UI (Client Component). Présente l'application, ses fonctionnalités (Workflow, Cas d'usage par rôle) et redirige vers le Dashboard ou la Documentation.
  functioning :  Utilise Framer Motion pour des animations fluides au scroll (Timeline et Tabs). Un composant interne `UseCasesTabs` gère un système d'onglets interactifs pour présenter le produit selon le rôle de l'utilisateur (PO, Dev, Designer).

  imports :
  - import { useState } from "react";
  - import Link from "next/link";
  - import { motion, AnimatePresence } from "framer-motion";
  - import { Users, FolderKanban, ListTree, Code2, ShieldCheck, Layers, ArrowRight, BookOpen, Building2, GitBranch, Palette, CheckCircle2, ClipboardList } from "lucide-react";
  - import Header from "@/components/layout/header/Header";
  
  exports : 
  - export default function Home()
  
  props  : 
  - Aucune (Page racine)
  
  usedBy :  
  - Routage Next.js (App Router)
  
  notes :   
  - Le composant `UseCasesTabs` est défini dans le même fichier pour simplifier la lecture de la landing page.
  - Les données de la timeline (`workflowSteps`) sont statiques et définies en bas du fichier.
*/

"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  FolderKanban,
  ListTree,
  Code2,
  ShieldCheck,
  Layers,
  ArrowRight,
  BookOpen,
  Building2,
  GitBranch,
  Palette,
  CheckCircle2,
  ClipboardList,
} from "lucide-react";
import Header from "@/components/layout/header/Header";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <section>
        <Header />
      </section>
      {/* Header / Navigation */}
      <header className="container mx-auto py-6 flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold text-xl">
          <Layers className="w-6 h-6 text-primary" />
          Ultimate App Maker
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto flex flex-col items-center text-center py-24 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4 max-w-3xl"
        >
          <span className="bg-muted text-muted-foreground px-4 py-1.5 rounded-full text-sm font-medium">
            Gestion de projet + Architecture de code
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
            De l'idée au code, <br className="hidden md:block" />
            <span className="text-primary">sans friction.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Organisez vos équipes, planifiez vos sprints avec une hiérarchie
            Scrum claire, et structurez les artefacts de votre application
            (Pages, Hooks, Composants) au même endroit.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <Link
              href="/dashboard"
              className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors"
            >
              Accéder au Dashboard <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/docs"
              className="border border-border px-6 py-3 rounded-lg font-medium flex items-center gap-2 hover:bg-muted transition-colors"
            >
              <BookOpen className="w-4 h-4" /> Documentation
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Mode d'emploi (Timeline Visuelle) */}
      <section className="container mx-auto py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold">Le Workflow Ultime</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Une méthodologie claire, de la création de l'espace de travail
            jusqu'à l'implémentation technique.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Ligne verticale */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

          <div className="space-y-12">
            {workflowSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Point sur la ligne */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-background border-4 border-primary -translate-x-1/2 z-10 flex items-center justify-center">
                  <step.icon className="w-4 h-4 text-primary" />
                </div>

                {/* Carte de contenu */}
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 text-right" : "md:pl-12"}`}
                >
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">
                    {step.step}
                  </span>
                  <h3 className="text-xl font-bold mt-1">{step.title}</h3>
                  <p className="text-muted-foreground text-sm mt-2">
                    {step.description}
                  </p>
                  {/* Badges Prisma */}
                  <div
                    className={`flex flex-wrap gap-2 mt-3 ${index % 2 === 0 ? "md:justify-end" : "md:justify-start"}`}
                  >
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cas d'usage par rôles (Système d'onglets) */}
      <section className="bg-muted/30 py-20 mt-16">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Conçu pour chaque rôle</h2>
            <p className="text-muted-foreground mt-2">
              Adaptez l'outil à votre métier, qu'il soit fonctionnel ou
              technique.
            </p>
          </div>

          <UseCasesTabs />
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="container mx-auto py-16 text-center">
        <h3 className="text-2xl font-bold mb-4">
          Prêt à structurer votre prochain projet ?
        </h3>
        <Link
          href="/register"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          Créer un compte gratuit <ArrowRight className="w-4 h-4" />
        </Link>
        <p className="text-xs text-muted-foreground mt-8">
          © {new Date().getFullYear()} Ultimate App Maker. Tous droits réservés.
        </p>
      </footer>
    </div>
  );
}

// Données pour la timeline (Mode d'emploi)
const workflowSteps = [
  {
    step: "Étape 1",
    icon: Building2,
    title: "Création du Workspace",
    description:
      "L'administrateur crée l'organisation racine, définit les sous-équipes (fonctionnelles ou organiques) et assigne les rôles.",
    tags: ["Team", "TeamRole.OWNER", "Teamtype.WORKSPACE"],
  },
  {
    step: "Étape 2",
    icon: FolderKanban,
    title: "Initialisation du Projet",
    description:
      "Au sein d'une équipe, un projet est créé. Il passe de DRAFT à ACTIVE, regroupant tout le backlog et les artefacts.",
    tags: ["Project", "ProjectStatus.ACTIVE"],
  },
  {
    step: "Étape 3",
    icon: ListTree,
    title: "Backlog & Hiérarchie Scrum",
    description:
      "Le Product Owner crée des Epics, les découpe en User Stories, puis en Tasks. Chaque item a une priorité et un statut.",
    tags: ["ItemScrum", "EPIC > USERSTORY > TASK", "Priority.HIGH"],
  },
  {
    step: "Étape 4",
    icon: Code2,
    title: "Implémentation & Artefacts",
    description:
      "Le développeur code la tâche et lie son travail à des artefacts précis (Hook, Component, Service) pour une traçabilité totale.",
    tags: ["ArtifactType.HOOK", "ArtifactType.COMPONENT"],
  },
];

// Composant Cas d'usage (Onglets interactifs)
const UseCasesTabs = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      id: 0,
      role: "Product Owner",
      icon: ClipboardList,
      title: "Planifiez et structurez le besoin",
      description:
        "Transformez une vision en un backlog actionnable. Gardez une trace de qui fait quoi et pourquoi.",
      features: [
        "Création d'Epics et de User Stories structurées",
        "Assignation de priorités (LOW, MEDIUM, HIGH, CRITICAL)",
        "Suivi du statut des tâches (TODO, IN_PROGRESS, REVIEW, DONE)",
        "Visibilité sur l'organisation grâce aux rôles MANAGER et VIEWER",
      ],
      prismaLink: "ItemType & Priority Enums",
    },
    {
      id: 1,
      role: "Développeur",
      icon: GitBranch,
      title: "Codez avec un contexte clair",
      description:
        "Ne perdez plus de temps à chercher où se trouve le code d'une fonctionnalité. Liez vos tâches à votre stack technique.",
      features: [
        "Association des tâches à des artefacts (HOOK, COMPONENT, SERVICE, UTIL)",
        "Organisation par packages/modules via le schéma de fichiers",
        "Documentation directe sur l'usage des props et des imports/exports",
        "Statut de développement synchronisé avec le board Scrum",
      ],
      prismaLink: "ArtifactType Enum",
    },
    {
      id: 2,
      role: "Designer",
      icon: Palette,
      title: "Centralisez l'identité visuelle",
      description:
        "Partagez vos assets et garantissez la cohérence de l'UI sans encombrer le backlog des développeurs.",
      features: [
        "Création de Galeries (PUBLIC, PRIVATE, UNLISTED)",
        "Upload d'images avec métadonnées (taille, format, dimensions)",
        "Organisation visuelle avec displayOrder personnalisé",
        "Référencement des artefacts de type PAGE et STYLE",
      ],
      prismaLink: "Gallery & GalleryItem Models",
    },
  ];

  const currentTab = tabs[activeTab];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Boutons Onglets */}
      <div className="flex flex-wrap justify-center gap-2 mb-8 border-b border-border pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-t-lg font-medium transition-colors relative ${
              activeTab === tab.id
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.role}
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
              />
            )}
          </button>
        ))}
      </div>

      {/* Contenu de l'onglet actif */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentTab.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="bg-background border border-border rounded-xl p-8 shadow-sm grid md:grid-cols-2 gap-8 items-center"
        >
          <div>
            <h3 className="text-2xl font-bold mb-3">{currentTab.title}</h3>
            <p className="text-muted-foreground mb-6">
              {currentTab.description}
            </p>
            <span className="inline-block text-xs font-mono bg-muted px-3 py-1 rounded-full text-primary">
              {currentTab.prismaLink}
            </span>
          </div>
          <div className="space-y-3">
            {currentTab.features.map((feature, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

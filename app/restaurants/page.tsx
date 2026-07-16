// type : page
// role : Page d'accueil du Dashboard - Présentation des fonctionnalités de gestion de projet
// fonctionnement : Affiche les sections hero, features, organisation et CTA avec design Glassmorphism
// imports : [next/image, next/link, components/ui/*, lucide-react, components/layout/header/Header]
// exports : [Home - page principale du dashboard]
// useby : [Layout principal]
// noteIA : merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Building2,
  Users,
  FolderKanban,
  Presentation,
  Database,
  GitBranch,
  CheckSquare,
  Palette,
  ArrowRight,
  Sparkles,
  Shield,
  CloudCog,
} from "lucide-react";
import Header from "@/components/layout/header/Header";

const features = [
  {
    icon: Presentation,
    title: "Présentation",
    description: "Vision, objectifs, contexte du projet.",
    href: "/projects/presentation",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: CloudCog,
    title: "Stack technique",
    description: "Langages, frameworks, bases de données, APIs.",
    href: "/projects/tech-stack",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: GitBranch,
    title: "Features",
    description: "Liste des fonctionnalités et priorités.",
    href: "/projects/features",
    color: "from-fuchsia-500 to-purple-500",
  },
  {
    icon: CheckSquare,
    title: "User stories",
    description: "Rédigez et priorisez vos user stories.",
    href: "/projects/user-stories",
    color: "from-purple-500 to-fuchsia-500",
  },
  {
    icon: Database,
    title: "Schéma de DB",
    description: "Modélisation visuelle et code SQL.",
    href: "/projects/db-schema",
    color: "from-rose-500 to-fuchsia-500",
  },
  {
    icon: FolderKanban,
    title: "Sprints & Tâches",
    description: "Planification, backlog, suivi des sprints.",
    href: "/projects/sprints",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Palette,
    title: "UX/UI",
    description: "Mockups, design system, composants.",
    href: "/projects/ux-ui",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Palette,
    title: "Prompt engineering",
    description: "Prompts pour générer du code, des schémas avec l'IA.",
    href: "/projects/prompt-engineering",
    color: "from-violet-500 to-purple-500",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Sphères d'arrière-plan animées - Style Glassmorphism */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-30 animate-pulse-soft"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-fuchsia-500 rounded-full filter blur-3xl opacity-30 animate-pulse-soft"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-pulse-soft"
          style={{ animationDelay: "2s" }}
        />
      </div>
      <section>
        un utilisateur un ou des works space un workspace a des equipes une
        equipe a des projets un projet a des personna et des Epics un epic ades
        user stories une Us a des taches sprint architecture Communication DEV
        (devtools : aide memoire, liens&commende)
      </section>
      <section>WorkSpace Team Project DEV</section>
      <section>
        model organization id type // workspace | team | displayOrder name slug
        description createdAt updatedAt isActive creator member[] ProjectItem[]
        model ProjectItem id type //projet | epipc | persona | userStory | task
        displayOrder name slug description createdAt updatedAt isActive creator
      </section>
      <Header />

      <div className="relative z-10">
        {/* Hero Section - Dark Mode Glassmorphism */}
        <section className="relative overflow-hidden py-20 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-8">
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold text-gray-300">
                <Sparkles className="mr-2 h-4 w-4 text-fuchsia-400" />
                <span>Nouvelle expérience de gestion de projet</span>
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-white">
                Gérez votre organisation
                <span className="block bg-gradient-to-r from-blue-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent animate-gradient bg-[length:200%]">
                  et vos projets comme jamais
                </span>
              </h1>
              <p className="max-w-3xl text-lg text-gray-300 md:text-xl">
                Une plateforme tout-en-un pour créer votre entreprise,
                constituer vos équipes, et piloter vos projets de l'idée à la
                livraison. User stories, sprints, schéma de base de données,
                UX/UI – tout est centralisé.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button
                  size="lg"
                  asChild
                  className="bg-gradient-to-r from-blue-500 to-fuchsia-500 text-white hover:shadow-lg hover:shadow-fuchsia-500/30 transition-all duration-300 hover:scale-105 border-0"
                >
                  <Link href="/auth/register">Commencer gratuitement</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="bg-gradient-to-r from-blue-500 to-fuchsia-500 text-white hover:shadow-lg hover:shadow-fuchsia-500/30 transition-all duration-300 hover:scale-105 border-0"
                >
                  <Link href="#features">En savoir plus</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features section: Organisation */}
        <section id="features" className="py-20">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white">
                Tout pour votre organisation
              </h2>
              <p className="mt-4 text-gray-300 md:text-xl max-w-3xl mx-auto">
                Créez et gérez votre entreprise ou équipe en quelques clics.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="bg-white/5 backdrop-blur-lg border-white/10 hover:border-fuchsia-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-fuchsia-500/20">
                <CardHeader>
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-fuchsia-500 rounded-xl w-fit shadow-lg shadow-fuchsia-500/30 mb-2">
                    <Building2 className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-white text-xl">
                    Entreprises & équipes
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Créez votre organisation, invitez des membres, définissez
                    des rôles (admin, manager, développeur, designer…).
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-white/5 backdrop-blur-lg border-white/10 hover:border-fuchsia-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-fuchsia-500/20">
                <CardHeader>
                  <div className="p-2 bg-gradient-to-br from-fuchsia-500 to-purple-500 rounded-xl w-fit shadow-lg shadow-fuchsia-500/30 mb-2">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-white text-xl">
                    Gestion des permissions
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Contrôlez l'accès aux projets, aux sprints et aux
                    ressources. Chaque membre voit uniquement ce dont il a
                    besoin.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-white/5 backdrop-blur-lg border-white/10 hover:border-fuchsia-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-fuchsia-500/20">
                <CardHeader>
                  <div className="p-2 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl w-fit shadow-lg shadow-fuchsia-500/30 mb-2">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-white text-xl">
                    Sécurité & conformité
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Authentification sécurisée, chiffrement des données et
                    journaux d'audit pour suivre les actions importantes.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Projects features */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white">
                Des projets bien structurés
              </h2>
              <p className="mt-4 text-gray-300 md:text-xl max-w-3xl mx-auto">
                Chaque projet dispose de pages dédiées pour chaque aspect :
                présentation, stack technique, features, user stories, schéma de
                base de données, sprints/tâches, et UX/UI.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {features.map(
                ({ icon: Icon, title, description, href, color }) => (
                  <Card
                    key={title}
                    className="group bg-white/5 backdrop-blur-lg border-white/10 hover:border-fuchsia-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-fuchsia-500/20"
                  >
                    <CardHeader>
                      <div
                        className={`p-2 bg-gradient-to-br ${color} rounded-xl w-fit shadow-lg mb-2`}
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <CardTitle className="text-white text-lg mt-2">
                        {title}
                      </CardTitle>
                      <CardDescription className="text-gray-400">
                        {description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Link
                        href={href}
                        className="inline-flex items-center text-sm font-medium text-fuchsia-400 hover:text-fuchsia-300 transition-colors duration-300 group-hover:gap-2"
                      >
                        Explorer
                        <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </CardContent>
                  </Card>
                ),
              )}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white">
                Comment ça marche ?
              </h2>
              <p className="mt-4 text-gray-300 md:text-xl">
                De la création de l'organisation à la livraison du projet.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-fuchsia-500 text-white flex items-center justify-center text-2xl font-bold mx-auto shadow-lg shadow-fuchsia-500/30">
                  1
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Créez votre organisation
                </h3>
                <p className="text-gray-400">
                  Entreprise, startup, association – ajoutez votre équipe et
                  définissez les rôles.
                </p>
              </div>
              <div className="text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-500 text-white flex items-center justify-center text-2xl font-bold mx-auto shadow-lg shadow-fuchsia-500/30">
                  2
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Lancez un projet
                </h3>
                <p className="text-gray-400">
                  Présentation, stack, features, user stories, schéma DB,
                  sprints, UX/UI – tout est modulaire.
                </p>
              </div>
              <div className="text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 text-white flex items-center justify-center text-2xl font-bold mx-auto shadow-lg shadow-fuchsia-500/30">
                  3
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Collaborez & itérez
                </h3>
                <p className="text-gray-400">
                  Suivez l'avancement des sprints, assignez des tâches, et
                  faites évoluer vos schémas et maquettes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-8 md:p-12 text-center">
              {/* Effet de fond */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-fuchsia-500/10 rounded-full blur-3xl"></div>

              <div className="relative">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">
                  Prêt à transformer votre gestion de projet ?
                </h2>
                <p className="mt-4 text-gray-300 md:text-lg max-w-2xl mx-auto">
                  Rejoignez les équipes qui centralisent leurs projets, leur
                  base de données et leur design au même endroit.
                </p>
                <Button
                  size="lg"
                  className="mt-8 bg-gradient-to-r from-blue-500 to-fuchsia-500 text-white hover:shadow-lg hover:shadow-fuchsia-500/30 transition-all duration-300 hover:scale-105 border-0"
                  asChild
                >
                  <Link href="/auth/register">Démarrer maintenant</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Styles pour les animations et la scrollbar personnalisée */}
      <style jsx>{`
        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }

        @keyframes pulse-soft {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.3;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.5;
          }
        }
        .animate-pulse-soft {
          animation: pulse-soft 6s ease-in-out infinite;
        }

        /* === SCROLLBAR PERSONNALISÉE === */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #d946ef);
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #60a5fa, #f0abfc);
          box-shadow: 0 0 20px rgba(217, 70, 239, 0.3);
        }

        /* Pour Firefox */
        * {
          scrollbar-width: thin;
          scrollbar-color: #d946ef rgba(255, 255, 255, 0.05);
        }

        /* Pour Edge et autres navigateurs */
        ::-ms-scrollbar {
          width: 8px;
          height: 8px;
        }

        ::-ms-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }

        ::-ms-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #d946ef);
          border-radius: 10px;
        }
      `}</style>
    </main>
  );
}

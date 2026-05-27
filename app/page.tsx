import Image from "next/image";
// app/page.tsx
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

const features = [
  {
    icon: Presentation,
    title: "Présentation",
    description: "Vision, objectifs, contexte du projet.",
    href: "/projects/presentation",
  },
  {
    icon: CloudCog,
    title: "Stack technique",
    description: "Langages, frameworks, bases de données, APIs.",
    href: "/projects/tech-stack",
  },
  {
    icon: GitBranch,
    title: "Features",
    description: "Liste des fonctionnalités et priorités.",
    href: "/projects/features",
  },
  {
    icon: CheckSquare,
    title: "User stories",
    description: "Rédigez et priorisez vos user stories.",
    href: "/projects/user-stories",
  },
  {
    icon: Database,
    title: "Schéma de DB",
    description: "Modélisation visuelle et code SQL.",
    href: "/projects/db-schema",
  },
  {
    icon: FolderKanban,
    title: "Sprints & Tâches",
    description: "Planification, backlog, suivi des sprints.",
    href: "/projects/sprints",
  },
  {
    icon: Palette,
    title: "UX/UI",
    description: "Mockups, design system, composants.",
    href: "/projects/ux-ui",
  },
  {
    icon: Palette,
    title: "Prompt engineering",
    description:
      "Regroupe l'ensemble des prompts pour générer du code, des schémas,... avec l’IA.",
    href: "/projects/prompt-engineering",
  },
];
export default function Home() {
  return (
    <main>
      <div>
        <div className="flex flex-col min-h-screen">
          {/* Hero Section */}
          <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 md:py-32">
            <div className="container px-4 md:px-6">
              <div className="flex flex-col items-center text-center space-y-8">
                <div className="inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-semibold bg-background">
                  <Sparkles className="mr-2 h-4 w-4 text-primary" />
                  <span>Nouvelle expérience de gestion de projet</span>
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                  Gérez votre organisation
                  <span className="block text-primary">
                    et vos projets comme jamais
                  </span>
                </h1>
                <p className="max-w-3xl text-lg text-muted-foreground md:text-xl">
                  Une plateforme tout-en-un pour créer votre entreprise,
                  constituer vos équipes, et piloter vos projets de l’idée à la
                  livraison. User stories, sprints, schéma de base de données,
                  UX/UI – tout est centralisé.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button size="lg" asChild>
                    <Link href="/auth/register">Commencer gratuitement</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="#features">En savoir plus</Link>
                  </Button>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
          </section>

          {/* Features section: Organisation */}
          <section id="features" className="py-20 bg-muted/30">
            <div className="container px-4 md:px-6">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                  Tout pour votre organisation
                </h2>
                <p className="mt-4 text-muted-foreground md:text-xl max-w-3xl mx-auto">
                  Créez et gérez votre entreprise ou équipe en quelques clics.
                </p>
              </div>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                  <CardHeader>
                    <Building2 className="h-10 w-10 text-primary mb-2" />
                    <CardTitle>Entreprises & équipes</CardTitle>
                    <CardDescription>
                      Créez votre organisation, invitez des membres, définissez
                      des rôles (admin, manager, développeur, designer…).
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <Users className="h-10 w-10 text-primary mb-2" />
                    <CardTitle>Gestion des permissions</CardTitle>
                    <CardDescription>
                      Contrôlez l’accès aux projets, aux sprints et aux
                      ressources. Chaque membre voit uniquement ce dont il a
                      besoin.
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <Shield className="h-10 w-10 text-primary mb-2" />
                    <CardTitle>Sécurité & conformité</CardTitle>
                    <CardDescription>
                      Authentification sécurisée, chiffrement des données et
                      journaux d’audit pour suivre les actions importantes.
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
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                  Des projets bien structurés
                </h2>
                <p className="mt-4 text-muted-foreground md:text-xl max-w-3xl mx-auto">
                  Chaque projet dispose de pages dédiées pour chaque aspect :
                  présentation, stack technique, features, user stories, schéma
                  de base de données, sprints/tâches, et UX/UI.
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {features.map(({ icon: Icon, title, description, href }) => (
                  <Card
                    key={title}
                    className="group hover:shadow-lg transition-all"
                  >
                    <CardHeader>
                      <Icon className="h-8 w-8 text-primary" />
                      <CardTitle className="text-xl mt-2">{title}</CardTitle>
                      <CardDescription>{description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Link
                        href={href}
                        className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                      >
                        Explorer
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* How it works */}
          <section className="py-20 bg-muted/30">
            <div className="container px-4 md:px-6">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                  Comment ça marche ?
                </h2>
                <p className="mt-4 text-muted-foreground md:text-xl">
                  De la création de l’organisation à la livraison du projet.
                </p>
              </div>
              <div className="grid gap-8 md:grid-cols-3">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-bold mx-auto">
                    1
                  </div>
                  <h3 className="text-xl font-semibold">
                    Créez votre organisation
                  </h3>
                  <p className="text-muted-foreground">
                    Entreprise, startup, association – ajoutez votre équipe et
                    définissez les rôles.
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-bold mx-auto">
                    2
                  </div>
                  <h3 className="text-xl font-semibold">Lancez un projet</h3>
                  <p className="text-muted-foreground">
                    Présentation, stack, features, user stories, schéma DB,
                    sprints, UX/UI – tout est modulaire.
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-bold mx-auto">
                    3
                  </div>
                  <h3 className="text-xl font-semibold">Collaborez & itérez</h3>
                  <p className="text-muted-foreground">
                    Suivez l’avancement des sprints, assignez des tâches, et
                    faites évoluer vos schémas et maquettes.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-20">
            <div className="container px-4 md:px-6">
              <div className="rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 p-8 md:p-12 text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Prêt à transformer votre gestion de projet ?
                </h2>
                <p className="mt-4 text-muted-foreground md:text-lg max-w-2xl mx-auto">
                  Rejoignez les équipes qui centralisent leurs projets, leur
                  base de données et leur design au même endroit.
                </p>
                <Button size="lg" className="mt-8" asChild>
                  <Link href="/auth/register">Démarrer maintenant</Link>
                </Button>
              </div>
            </div>
          </section>
        </div>
        );
      </div>
      <div>
        <section>
          <h2>Type de page :</h2>
          <h3> Admin :</h3>
          <p> Dashboard</p>
          <h3> Public :</h3>
          <p>Demo</p>
          <p>Pricing</p>
          <h3> user</h3>
          <p>organisation</p>
          <p>Projet</p>
          <h3>Dev :</h3>
          <p>Bs </p>
        </section>
        <section>
          <h2>Organisation :</h2>
          <p>Dashboard</p>
          <p>Members</p>
          <p>Settings</p>
        </section>
        <section>
          <h2>Projet :</h2>
          <p>Concept</p>
          <p>Feature</p>
          <p>Stack</p>
          <p>Ux-dessign</p>
          <p>Base de données</p>
          <p>Achitecture </p>
          <p>Roadmap </p>
        </section>
      </div>
    </main>
  );
}

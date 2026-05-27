// app/page.tsx
import { CodeBlock } from "@/components/ui/code-block";
import {
  ArrowRight,
  CheckCircle,
  Cpu,
  Database,
  FileCode,
  LayoutTemplate,
  Sparkles,
  Zap,
  Users,
  CreditCard,
  Clock,
  Shield,
  GitBranch,
  Server,
  Box,
  Settings,
} from "lucide-react";

// Schéma Prisma complet (extrait mais suffisant pour la démo)
const fullPrismaSchema = `model User {
  id            String        @id @default(cuid())
  email         String        @unique
  name          String?
  image         String?
  emailVerified Boolean       @default(false)
  accounts      Account[]
  sessions      Session[]
  organizations OrganizationMember[]
  teams         TeamMember[]
  createdProjects Project[]   @relation("ProjectOwner")
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt
}

model Organization {
  id          String   @id @default(cuid())
  name        String
  slug        String   @unique
  description String?
  ownerId     String
  owner       User     @relation(fields: [ownerId], references: [id])
  members     OrganizationMember[]
  teams       Team[]
  projects    Project[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Project {
  id          String        @id @default(cuid())
  name        String
  slug        String        @unique
  description String?
  status      ProjectStatus @default(DRAFT)
  organizationId String
  organization   Organization @relation(fields: [organizationId], references: [id])
  teamId      String?
  ownerId     String
  owner       User          @relation("ProjectOwner", fields: [ownerId], references: [id])
  techStack   Json?
  epics       Epic[]
  createdAt   DateTime      @default(now())
  updatedAt   DateTime      @updatedAt
}

model Epic {
  id          String   @id @default(cuid())
  title       String
  description String?
  status      EpicStatus @default(TODO)
  projectId   String
  project     Project  @relation(fields: [projectId], references: [id])
  features    Feature[]
  createdAt   DateTime @default(now())
}

model Feature {
  id          String        @id @default(cuid())
  title       String
  description String?
  status      FeatureStatus @default(BACKLOG)
  priority    Int           @default(1)
  epicId      String
  epic        Epic          @relation(fields: [epicId], references: [id])
  createdAt   DateTime      @default(now())
}

enum ProjectStatus { DRAFT ACTIVE ARCHIVED }
enum EpicStatus { TODO IN_PROGRESS DONE }
enum FeatureStatus { BACKLOG PLANNED IN_PROGRESS DONE }`;

const architectureTree = `📁 projet-genere/
├── 📁 prisma/
│   ├── schema.prisma
│   └── seed.ts
├── 📁 src/
│   ├── 📁 app/
│   │   ├── (auth)/login/page.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── dashboard/projects/[id]/page.tsx
│   │   └── api/[...routes]
│   ├── 📁 components/
│   │   ├── ui/ (Button, Card, Table...)
│   │   ├── forms/
│   │   └── layouts/
│   ├── 📁 features/
│   │   ├── projects/
│   │   ├── epics/
│   │   └── generators/
│   ├── 📁 lib/
│   ├── 📁 server/
│   ├── 📁 ai/
│   │   ├── orchestrator.ts
│   │   └── prompts/
│   └── 📁 store/
├── 📁 docs/
├── package.json
└── docker-compose.yml`;

const fullFeatures = [
  "Génération définition produit (cible, business model, modules)",
  "Génération features (MVP, backlog, dépendances)",
  "Génération stack technique (frontend, backend, db, auth)",
  "Génération roadmap produit & technique (sprints, jalons)",
  "Génération architecture dossiers (clean architecture, imports)",
  "Génération schéma Prisma (tables, relations, enums, indexes)",
  "Génération CRUD complet (create, update, delete, pagination, filtres)",
  "Génération composants UI (DataTable, Modal, Form, Card, Sidebar, Navbar)",
  "Génération layouts (dashboard, auth, public, admin)",
  "Génération pages (/dashboard, /admin, /settings, /projects, /users)",
  "Génération formulaires (validation Zod, champs dynamiques, loading)",
  "Génération API routes (REST endpoints)",
  "Génération fake data (seed.ts avec Faker, relations cohérentes)",
  "Génération documentation (README, API.md, DB.md, ARCHITECTURE.md)",
  "Génération diagrammes (Mermaid : relationnel, système, flux)",
  "Assistant IA intégré (refactor, amélioration architecture)",
  "Multi-framework (Next.js, Nuxt, NestJS, Laravel, Django – phase 12)",
];

const techStack = {
  frontend: [
    "Next.js 15 (App Router)",
    "TypeScript",
    "TailwindCSS + Shadcn UI",
    "Zustand",
    "React Hook Form + Zod",
    "Monaco Editor",
    "Mermaid.js",
  ],
  backend: [
    "Next.js Route Handlers",
    "Better Auth",
    "Prisma ORM",
    "SQLite (dev) / PostgreSQL (prod)",
    "Ollama (local)",
    "BullMQ + Redis",
  ],
  infrastructure: ["Vercel / Neon", "Docker", "Sentry", "Stripe", "Resend"],
};

const roadmapPhases = [
  {
    name: "Foundation",
    weeks: "1-2",
    tasks: [
      "Next.js + TS + Tailwind + Shadcn",
      "Prisma + SQLite",
      "Better Auth",
      "Ollama installé (qwen2.5-coder)",
    ],
  },
  {
    name: "Auth & Organizations",
    weeks: "3",
    tasks: [
      "Pages login/register",
      "Création d’organisation",
      "Invitation membres + rôles",
      "Middleware protection",
    ],
  },
  {
    name: "Project Management",
    weeks: "4-5",
    tasks: ["CRUD projets", "Éditeur EPIC / Features", "Backlog et priorités"],
  },
  {
    name: "AI Engine (cœur)",
    weeks: "6-7",
    tasks: [
      "Orchestrateur IA",
      "Prompts définition produit / schema",
      "Parsing JSON + code",
      "Génération fichiers (fs)",
    ],
  },
  {
    name: "Générateurs complets",
    weeks: "8-9",
    tasks: [
      "Génération projet complet",
      "Stack, schema, CRUD",
      "Pages, composants, layouts",
    ],
  },
  {
    name: "Export & UX",
    weeks: "10",
    tasks: ["Export ZIP", "Monaco Editor", "Visualisation Mermaid"],
  },
  {
    name: "Documentation & Seed",
    weeks: "11",
    tasks: ["README, API.md auto", "Fake data Faker", "Seed cohérente"],
  },
  {
    name: "Billing",
    weeks: "12",
    tasks: ["Stripe + quotas IA", "Plans Free/Pro"],
  },
];

const pricing = [
  { plan: "Free", price: "0€", quota: "5 générations/mois", members: 1 },
  { plan: "Pro", price: "19€/mois", quota: "Illimité", members: 3 },
  {
    plan: "Team",
    price: "49€/mois",
    quota: "Illimité + priorité",
    members: 10,
  },
  {
    plan: "Enterprise",
    price: "Sur devis",
    quota: "On-premise",
    members: "Illimité",
  },
];

const kpis = [
  { metric: "Temps de génération d’un projet", target: "< 30 secondes" },
  {
    metric: "Qualité du code généré (exécutable sans erreur)",
    target: "> 80%",
  },
  { metric: "Taux de rétention (J+7)", target: "30%" },
  { metric: "Projets générés par utilisateur actif", target: "3 / mois" },
];

const teamRoles = [
  {
    role: "Lead Dev Fullstack",
    skills: "Next.js, Prisma, Ollama",
    missions: "Architecture, générateurs",
  },
  {
    role: "AI Engineer",
    skills: "Prompt engineering, Ollama",
    missions: "Qualité des réponses IA",
  },
  {
    role: "Frontend UI",
    skills: "Tailwind, Shadcn, Monaco",
    missions: "Interface IDE-like",
  },
  {
    role: "DevOps",
    skills: "Docker, Vercel, Neon",
    missions: "Déploiement et scaling",
  },
];

const risks = [
  {
    risk: "Réponse IA trop lente",
    mitigation: "Streaming + queue BullMQ + fallback modèle plus petit",
  },
  {
    risk: "Code généré non fonctionnel",
    mitigation: "Validation automatique + tests unitaires sur les sorties",
  },
  {
    risk: "Complexité multi-framework",
    mitigation: "Commencer par Next.js uniquement pour MVP",
  },
];

export default function FullDocumentationPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center rounded-full border border-zinc-700 bg-zinc-800/50 px-4 py-1 text-sm backdrop-blur-sm">
            <Sparkles className="mr-2 h-4 w-4 text-yellow-400" />
            AI Software Architect – Documentation complète
          </div>
          <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-7xl">
            De l’idée à l’architecture
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
            Version MVP → V1 • Stack Next.js 15 + TypeScript + Prisma + Ollama +
            TailwindCSS
          </p>
        </div>

        {/* Présentation */}
        <section className="mb-20 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 backdrop-blur-sm">
          <h2 className="mb-4 text-3xl font-bold">1. Présentation du projet</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold text-indigo-400">
                Vision produit
              </h3>
              <p className="mt-2 text-zinc-300">
                Une plateforme IA locale capable de transformer une simple idée
                en projet fullstack structuré, documenté et prêt à être déployé.
              </p>
              <h3 className="mt-4 text-xl font-semibold text-indigo-400">
                Problème résolu
              </h3>
              <p className="mt-2 text-zinc-300">
                Les développeurs et startups passent trop de temps sur la
                conception initiale, le choix de la stack, la création des
                fichiers, l’écriture du CRUD et la documentation.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-indigo-400">
                Solution
              </h3>
              <p className="mt-2 text-zinc-300">
                Un générateur IA qui produit automatiquement : définition
                produit, features, stack technique, roadmap, architecture,
                schéma Prisma, CRUD, pages, composants, API routes, fake data,
                documentation complète.
              </p>
              <h3 className="mt-4 text-xl font-semibold text-indigo-400">
                Différenciateurs clés
              </h3>
              <ul className="mt-2 space-y-1 text-zinc-300">
                <li>
                  ✅ Vercel v0 → UI seulement –{" "}
                  <span className="text-green-400">
                    Notre avantage : Fullstack + DB + API
                  </span>
                </li>
                <li>
                  ✅ Replit AI → Cloud obligatoire –{" "}
                  <span className="text-green-400">Local (Ollama)</span>
                </li>
                <li>
                  ✅ Lovable → Templates fixes –{" "}
                  <span className="text-green-400">Génération dynamique</span>
                </li>
                <li>
                  ✅ Copilot → Complétion –{" "}
                  <span className="text-green-400">Architecture entière</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Cible & Business Model */}
        <section className="mb-20 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8">
          <h2 className="mb-4 text-3xl font-bold">2. Cible & Business Model</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold text-indigo-400">
                Utilisateurs cibles
              </h3>
              <ul className="mt-2 space-y-1 text-zinc-300">
                <li>• Solo développeurs – bases de projet rapidement</li>
                <li>• Startups – MVP en 1 heure au lieu d’1 semaine</li>
                <li>• Agences web – templates sur mesure</li>
                <li>• Formateurs / écoles – projets pédagogiques</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-indigo-400">
                Business model (Phase 10)
              </h3>
              <div className="mt-2 overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead className="border-b border-zinc-700">
                    <tr>
                      <th className="py-2">Plan</th>
                      <th>Prix</th>
                      <th>Quota IA</th>
                      <th>Membres</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pricing.map((p) => (
                      <tr key={p.plan} className="border-b border-zinc-800">
                        <td className="py-2 font-semibold">{p.plan}</td>
                        <td>{p.price}</td>
                        <td>{p.quota}</td>
                        <td>{p.members}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-zinc-400">
                Moteur de revenus : abonnements Stripe + templates premium +
                multi-framework payant.
              </p>
            </div>
          </div>
        </section>

        {/* Features complètes */}
        <section className="mb-20">
          <h2 className="mb-6 text-3xl font-bold">3. Features complètes</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fullFeatures.map((feature, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 rounded-lg border border-zinc-800 bg-zinc-900/30 p-3"
              >
                <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-indigo-400" />
                <span className="text-sm text-zinc-300">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Stack technique */}
        <section className="mb-20 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8">
          <h2 className="mb-4 text-3xl font-bold">
            4. Stack technique détaillée
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="flex items-center gap-2 text-xl font-semibold text-indigo-400">
                <LayoutTemplate className="h-5 w-5" /> Frontend
              </h3>
              <ul className="mt-2 space-y-1 text-zinc-300">
                {techStack.frontend.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-2 text-xl font-semibold text-indigo-400">
                <Server className="h-5 w-5" /> Backend & IA
              </h3>
              <ul className="mt-2 space-y-1 text-zinc-300">
                {techStack.backend.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-2 text-xl font-semibold text-indigo-400">
                <Box className="h-5 w-5" /> Infrastructure
              </h3>
              <ul className="mt-2 space-y-1 text-zinc-300">
                {techStack.infrastructure.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Schéma DB complet */}
        <section className="mb-20">
          <h2 className="mb-4 text-3xl font-bold">
            5. Schéma de base de données (Prisma)
          </h2>
          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <CodeBlock code={fullPrismaSchema} lang="prisma" />
          </div>
          <p className="mt-3 text-sm text-zinc-500">
            Schéma complet incluant User, Organization, Project, Epic, Feature,
            et les relations.
          </p>
        </section>

        {/* Architecture dossiers */}
        <section className="mb-20 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8">
          <h2 className="mb-4 text-3xl font-bold">
            6. Architecture des dossiers (générée)
          </h2>
          <pre className="overflow-x-auto rounded-lg bg-black/50 p-4 text-sm text-zinc-300">
            {architectureTree}
          </pre>
        </section>

        {/* Roadmap détaillée */}
        <section className="mb-20">
          <h2 className="mb-6 text-3xl font-bold">
            7. Roadmap de développement (MVP → V1)
          </h2>
          <div className="space-y-4">
            {roadmapPhases.map((phase, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-zinc-800 bg-zinc-900/30 p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold text-indigo-400">
                    {phase.name}
                  </h3>
                  <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs">
                    Semaines {phase.weeks}
                  </span>
                </div>
                <ul className="mt-2 ml-5 list-disc text-zinc-300">
                  {phase.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Guide installation */}
        <section className="mb-20 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8">
          <h2 className="mb-4 text-3xl font-bold">
            8. Installation & Développement
          </h2>
          <pre className="overflow-x-auto rounded-lg bg-black/50 p-4 text-sm text-green-300">
            {`# Prérequis : Node.js 20+, Docker (optionnel), Ollama installé
git clone https://github.com/your/ai-software-architect.git
cd ai-software-architect
npm install
cp .env.example .env.local
# Ajouter OLLAMA_API_URL=http://localhost:11434
npx prisma migrate dev --name init
npx prisma db seed
ollama pull qwen2.5-coder
ollama serve
npm run dev`}
          </pre>
          <h3 className="mt-6 text-xl font-semibold text-indigo-400">
            Tester une génération
          </h3>
          <ol className="mt-2 list-inside list-decimal text-zinc-300">
            <li>
              Aller sur{" "}
              <code className="rounded bg-black/50 px-1">
                http://localhost:3000/dashboard/projects/new
              </code>
            </li>
            <li>
              Saisir :{" "}
              <em>
                “Je veux créer un SaaS de réservation de salles de réunion”
              </em>
            </li>
            <li>
              Cliquer Générer – L’IA produit définition, features, stack,
              schema, CRUD, export ZIP.
            </li>
          </ol>
        </section>

        {/* KPIs */}
        <section className="mb-20 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8">
          <h2 className="mb-4 text-3xl font-bold">9. KPIs & Succès MVP</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {kpis.map((kpi) => (
              <div
                key={kpi.metric}
                className="flex justify-between rounded-lg border border-zinc-800 p-3"
              >
                <span className="text-zinc-300">{kpi.metric}</span>
                <span className="font-mono text-indigo-400">{kpi.target}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Équipe */}
        <section className="mb-20 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8">
          <h2 className="mb-4 text-3xl font-bold">
            10. Équipe & Rôles suggérés
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {teamRoles.map((role) => (
              <div
                key={role.role}
                className="rounded-lg border border-zinc-800 p-4"
              >
                <h3 className="text-lg font-semibold text-indigo-400">
                  {role.role}
                </h3>
                <p className="text-sm text-zinc-400">
                  Compétences : {role.skills}
                </p>
                <p className="text-sm text-zinc-400">
                  Missions : {role.missions}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Risques */}
        <section className="mb-20 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8">
          <h2 className="mb-4 text-3xl font-bold">11. Risques & Mitigations</h2>
          <div className="space-y-3">
            {risks.map((r) => (
              <div
                key={r.risk}
                className="rounded-lg border border-red-800/50 bg-red-950/20 p-3"
              >
                <span className="font-semibold text-red-300">⚠️ {r.risk}</span>
                <p className="text-sm text-zinc-300">✅ {r.mitigation}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Conclusion & CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 p-8 text-center backdrop-blur-sm">
          <h2 className="text-3xl font-bold">
            12. Conclusion & Appel à action
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-zinc-300">
            AI Software Architect est un <strong>CTO artificiel local</strong>{" "}
            qui transforme une idée en projet fullstack prêt à coder.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button className="inline-flex items-center rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-zinc-200">
              Commencer gratuitement <ArrowRight className="ml-2 h-4 w-4" />
            </button>
            <button className="inline-flex items-center rounded-full border border-zinc-700 px-6 py-3 font-semibold transition hover:bg-zinc-800">
              Voir la démo
            </button>
          </div>
          <p className="mt-6 text-sm text-zinc-400">
            🔒 Aucune carte bancaire – 5 générations gratuites
          </p>
        </section>

        <section>Liste des element schadcn ui utilisés :</section>
        <section>Liste des icone Lucide-react utilisés :</section>
      </div>
    </main>
  );
}

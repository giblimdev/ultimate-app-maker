// app/devpage.tsx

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

export default function FullDocumentationPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-white">
      <section className="max-w-4xl mx-auto py-16 px-4">
        <h1 className="text-4xl font-bold mb-8">Documentation Complète</h1>
        <p className="mb-6">
          Cette page présente la documentation complète de l'application, y
          compris les composants, les pages et les fonctionnalités, les commande
          frequement utiliser, la liste des icone lucide , la liste des
          composant chadcn, la liste des emoji.
        </p>
      </section>
      <section className="max-w-4xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold mb-6">Composants</h2>
        <p className="mb-4"></p>
      </section>
      <section className="max-w-4xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold mb-6">Document</h2>
        <p className="mb-4"></p>
      </section>
    </main>
  );
}

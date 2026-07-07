// components/designSample.tsx
// Composant de démonstration du système de design utilisant uniquement Tailwind CSS, shadcn/ui et Framer Motion.
// Sans CSS personnalisé (ni CSS-in-JS, ni CSS modules).
// Corrections TypeScript : utilisation de `as const` pour les transitions et les animations.

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Building2,
  Sparkles,
  ArrowRight,
  Check,
  AlertCircle,
  Info,
  X,
} from "lucide-react";

// Variantes d'animation pour les cartes (hover) - typage correct
const cardHover = {
  hover: {
    scale: 1.05,
    boxShadow: "0 20px 40px rgba(217, 70, 239, 0.2)",
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

// Animation pour les sphères flottantes - avec `as const` pour satisfaire TypeScript
const floatingSphere = (delay: number) => ({
  animate: {
    y: [0, -20, 0],
    opacity: [0.3, 0.5, 0.3],
    scale: [1, 1.1, 1],
  },
  transition: {
    duration: 6,
    delay,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
});

// Animation du texte en dégradé (background position)
const gradientTextAnimation = {
  animate: {
    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
  },
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "linear" as const,
  },
};

const DesignSample = () => {
  const [inputValue, setInputValue] = useState("");

  return (
    <main className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden p-8">
      {/* Sphères d'arrière-plan animées avec Framer Motion */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"
          {...floatingSphere(0)}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-fuchsia-500 rounded-full filter blur-3xl"
          {...floatingSphere(1)}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"
          {...floatingSphere(2)}
        />
      </div>

      <div className="relative z-10 container mx-auto space-y-12">
        <h1 className="text-4xl font-extrabold text-white text-center">
          Système de Design
          <motion.span
            className="block bg-gradient-to-r from-blue-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent bg-[length:200%]"
            {...gradientTextAnimation}
          >
            Tous les composants
          </motion.span>
        </h1>

        {/* ===== TYPOGRAPHIE ===== */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white border-b border-white/10 pb-2">
            Typographie
          </h2>
          <div className="grid gap-4 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10">
            <h1 className="text-6xl font-extrabold text-white">
              H1 - Titre principal
            </h1>
            <h2 className="text-4xl font-bold text-white">
              H2 - Titre de section
            </h2>
            <h3 className="text-2xl font-semibold text-white">
              H3 - Sous-titre
            </h3>
            <h4 className="text-xl font-medium text-white">
              H4 - Titre de carte
            </h4>
            <p className="text-lg text-gray-300">
              Paragraphe standard – Lorem ipsum dolor sit amet, consectetur
              adipiscing elit.
            </p>
            <p className="text-sm text-gray-400">
              Petite description – Utilisée pour les sous-titres, les légendes,
              etc.
            </p>
            <span className="text-xs text-gray-500">
              Texte très petit (caption)
            </span>
          </div>
        </section>

        {/* ===== BOUTONS ===== */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white border-b border-white/10 pb-2">
            Boutons
          </h2>
          <div className="grid gap-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10">
            <div className="flex flex-wrap gap-4">
              <Button>Défaut</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="secondary">Secondaire</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructif</Button>
              <Button size="sm">Petit</Button>
              <Button size="lg">Grand</Button>
              <Button disabled>Désactivé</Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="bg-gradient-to-r from-blue-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/30 border-0">
                  Gradient
                </Button>
              </motion.div>
              <Button
                variant="outline"
                className="border-fuchsia-500 text-fuchsia-400 hover:bg-fuchsia-500/10"
              >
                Outline personnalisé
              </Button>
              <Button className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20">
                Glassmorphism
              </Button>
            </div>
          </div>
        </section>

        {/* ===== CARTES ===== */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white border-b border-white/10 pb-2">
            Cartes (Glassmorphism)
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10">
            <motion.div whileHover="hover" variants={cardHover}>
              <Card className="bg-white/5 backdrop-blur-lg border-white/10 h-full">
                <CardHeader>
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-fuchsia-500 rounded-xl w-fit shadow-lg shadow-fuchsia-500/30 mb-2">
                    <Building2 className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-white">Carte avec icône</CardTitle>
                  <CardDescription className="text-gray-400">
                    Description de la carte. Effet glassmorphism avec hover.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">Contenu de la carte.</p>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="ghost"
                    className="text-fuchsia-400 hover:text-fuchsia-300"
                  >
                    Action <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>

            <motion.div whileHover="hover" variants={cardHover}>
              <Card className="bg-white/5 backdrop-blur-lg border-white/10 h-full">
                <CardHeader>
                  <CardTitle className="text-white">Carte simple</CardTitle>
                  <CardDescription className="text-gray-400">
                    Sans icône, avec contenu.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div whileHover="hover" variants={cardHover}>
              <Card className="bg-white/5 backdrop-blur-lg border-white/10 h-full">
                <CardHeader>
                  <CardTitle className="text-white">Avec badge</CardTitle>
                  <CardDescription className="text-gray-400">
                    <Badge variant="secondary" className="mt-2">
                      Nouveau
                    </Badge>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">
                    Contenu avec un badge intégré.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* ===== CHAMPS DE SAISIE ===== */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white border-b border-white/10 pb-2">
            Champs de saisie
          </h2>
          <div className="grid gap-6 md:grid-cols-2 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10">
            <div className="space-y-2">
              <Label htmlFor="input-text" className="text-white">
                Input texte
              </Label>
              <Input
                id="input-text"
                placeholder="Saisissez du texte..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="input-email" className="text-white">
                Email
              </Label>
              <Input
                id="input-email"
                type="email"
                placeholder="exemple@email.com"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="input-password" className="text-white">
                Mot de passe
              </Label>
              <Input
                id="input-password"
                type="password"
                placeholder="••••••••"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="input-disabled" className="text-white">
                Désactivé
              </Label>
              <Input
                id="input-disabled"
                placeholder="Désactivé"
                disabled
                className="bg-white/5 border-white/10 text-gray-400"
              />
            </div>
          </div>
        </section>

        {/* ===== SÉLECTEUR ===== */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white border-b border-white/10 pb-2">
            Sélecteur (Select)
          </h2>
          <div className="p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10">
            <Select>
              <SelectTrigger className="w-[180px] bg-white/10 border-white/20 text-white">
                <SelectValue placeholder="Choisir une option" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-white/20 text-white">
                <SelectItem value="option1">Option 1</SelectItem>
                <SelectItem value="option2">Option 2</SelectItem>
                <SelectItem value="option3">Option 3</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </section>

        {/* ===== BADGES ===== */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white border-b border-white/10 pb-2">
            Badges
          </h2>
          <div className="flex flex-wrap gap-3 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10">
            <Badge>Défaut</Badge>
            <Badge variant="secondary">Secondaire</Badge>
            <Badge variant="destructive">Destructif</Badge>
            <Badge variant="outline" className="text-white border-white/30">
              Outline
            </Badge>
            <Badge className="bg-gradient-to-r from-blue-500 to-fuchsia-500 text-white">
              Gradient
            </Badge>
            <Badge className="bg-fuchsia-500/20 text-fuchsia-400 border border-fuchsia-500/30">
              Personnalisé
            </Badge>
          </div>
        </section>

        {/* ===== TABLEAU ===== */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white border-b border-white/10 pb-2">
            Tableau
          </h2>
          <div className="p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-white/10">
                  <TableHead className="text-white">Nom</TableHead>
                  <TableHead className="text-white">Rôle</TableHead>
                  <TableHead className="text-white">Statut</TableHead>
                  <TableHead className="text-white">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow className="border-white/10 hover:bg-white/5">
                  <TableCell className="text-gray-300">Alice Dupont</TableCell>
                  <TableCell className="text-gray-300">Développeuse</TableCell>
                  <TableCell>
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                      Actif
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-fuchsia-400"
                    >
                      Éditer
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow className="border-white/10 hover:bg-white/5">
                  <TableCell className="text-gray-300">Bob Martin</TableCell>
                  <TableCell className="text-gray-300">Designer</TableCell>
                  <TableCell>
                    <Badge variant="secondary">En attente</Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-fuchsia-400"
                    >
                      Éditer
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </section>

        {/* ===== ICÔNES ET INDICATEURS ===== */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white border-b border-white/10 pb-2">
            Icônes & Alertes
          </h2>
          <div className="flex flex-wrap gap-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10">
            <div className="flex items-center gap-2 text-white">
              <Check className="h-5 w-5 text-emerald-400" />
              <span>Succès</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <AlertCircle className="h-5 w-5 text-amber-400" />
              <span>Attention</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Info className="h-5 w-5 text-blue-400" />
              <span>Information</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <X className="h-5 w-5 text-rose-400" />
              <span>Erreur</span>
            </div>
          </div>
        </section>

        {/* ===== SPARKLES / BADGE DE STATUT ===== */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white border-b border-white/10 pb-2">
            Éléments divers
          </h2>
          <div className="flex flex-wrap gap-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10">
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold text-gray-300">
              <Sparkles className="mr-2 h-4 w-4 text-fuchsia-400" />
              <span>Nouvelle fonctionnalité</span>
            </div>
            <div className="inline-flex items-center rounded-full bg-fuchsia-500/20 px-3 py-1 text-sm text-fuchsia-400 border border-fuchsia-500/30">
              <span>Beta</span>
            </div>
          </div>
        </section>

        {/* ===== FOOTER / CTA ===== */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white border-b border-white/10 pb-2">
            Appel à l'action (CTA)
          </h2>
          <motion.div
            className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-8 md:p-12 text-center"
            whileHover={{ boxShadow: "0 0 40px rgba(217, 70, 239, 0.2)" }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-fuchsia-500/10 rounded-full blur-3xl"></div>
            <div className="relative">
              <h3 className="text-2xl font-bold text-white">
                Prêt à commencer ?
              </h3>
              <p className="mt-2 text-gray-300 max-w-2xl mx-auto">
                Rejoignez dès maintenant et découvrez tous les avantages.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="mt-6 bg-gradient-to-r from-blue-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/30 border-0"
                >
                  Commencer
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
};

export default DesignSample;

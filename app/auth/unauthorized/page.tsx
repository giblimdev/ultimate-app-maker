// @/app/unauthorized/page.tsx
// type : page
// role : Page d'accès refusé - Affichée lorsqu'un utilisateur n'a pas les permissions nécessaires
// fonctionnement : Affiche un message d'erreur avec des options de navigation
// imports : [next/link, components/ui/button, lucide-react]
// exports : [UnauthorizedPage - page d'accès refusé]
// useby : [Middleware de protection des routes]
// noteIA : merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ShieldAlert,
  Home,
  ArrowLeft,
  Mail,
  Lock,
  AlertTriangle,
} from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Sphères d'arrière-plan animées - Style Glassmorphism */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 bg-red-500 rounded-full filter blur-3xl opacity-30 animate-pulse-soft"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-500 rounded-full filter blur-3xl opacity-30 animate-pulse-soft"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-fuchsia-500 rounded-full filter blur-3xl opacity-20 animate-pulse-soft"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto">
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl shadow-2xl p-8 md:p-12 border border-white/10">
          {/* Logo / Icon */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-orange-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <div className="relative p-6 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-full border border-red-500/30">
                <ShieldAlert className="w-20 h-20 text-red-400" />
              </div>
            </div>
          </div>

          {/* Titre */}
          <div className="text-center mb-8">
            <div className="inline-block mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 backdrop-blur-sm rounded-full border border-red-500/30 text-red-400 text-sm">
                <Lock className="w-4 h-4" />
                Accès restreint
              </span>
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">Accès refusé</h1>
            <p className="text-xl text-gray-300 mb-2">
              Vous n&apos;avez pas les permissions nécessaires
            </p>
            <p className="text-sm text-gray-400">
              Cette page est réservée aux utilisateurs autorisés
            </p>
          </div>

          {/* Message détaillé - Glassmorphism */}
          <div className="bg-red-500/10 backdrop-blur-sm border border-red-500/20 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3 mb-3">
              <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <h3 className="font-semibold text-red-300">
                Pourquoi je vois cette page ?
              </h3>
            </div>
            <ul className="text-sm text-gray-300 space-y-2 pl-8">
              <li className="flex items-start">
                <span className="mr-2 text-red-400">•</span>
                <span>
                  Votre compte n&apos;a pas le rôle requis pour accéder à cette
                  section
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-red-400">•</span>
                <span>
                  Vous tentez d&apos;accéder à une zone administrateur ou
                  développeur
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-red-400">•</span>
                <span>
                  Vos permissions ont peut-être été modifiées récemment
                </span>
              </li>
            </ul>
          </div>

          {/* Boutons d'action */}
          <div className="space-y-3">
            <Link href="/" className="block">
              <Button
                className="w-full bg-gradient-to-r from-blue-500 to-fuchsia-500 text-white hover:shadow-lg hover:shadow-fuchsia-500/30 transition-all duration-300 hover:scale-105 border-0"
                size="lg"
              >
                <Home className="w-5 h-5 mr-2" />
                Retour à l&apos;accueil
              </Button>
            </Link>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="w-full border-white/20 text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                size="lg"
                onClick={() => window.history.back()}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Page précédente
              </Button>

              <Link href="/support" className="block">
                <Button
                  variant="outline"
                  className="w-full border-white/20 text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                  size="lg"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Support
                </Button>
              </Link>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-center text-sm text-gray-400">
              Si vous pensez qu&apos;il s&apos;agit d&apos;une erreur, veuillez
              contacter un administrateur
            </p>
          </div>
        </div>
      </div>

      {/* Styles pour les animations */}
      <style jsx>{`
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
      `}</style>
    </div>
  );
}

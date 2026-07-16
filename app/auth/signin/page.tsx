//@/app/auth/singin

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { toast } from "sonner";
import { signIn } from "@/lib/auth/auth-client";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Connexion email/password
  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await signIn.email({ email, password });
      setLoading(false);

      if (error) toast.error(error.message);
      else {
        toast.success("Connexion réussie !");
        setTimeout(() => (window.location.href = "/"), 800);
      }
    } catch (err: unknown) {
      setLoading(false);
      const errorMessage =
        err instanceof Error ? err.message : "Erreur lors de la connexion";
      toast.error(errorMessage);
    }
  };

  // Connexion OAuth
  const handleSocial = async (provider: "github" | "google") => {
    try {
      await signIn.social({ provider });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Erreur OAuth";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-slate-800 to-purple-900 overflow-hidden">
      {/* Sphères d'arrière-plan animées */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-30 animate-pulse-soft"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute -bottom-40 -right-40 w-96 h-96 bg-fuchsia-500 rounded-full filter blur-3xl opacity-30 animate-pulse-soft"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-pulse-soft"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md mx-auto bg-white/5 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/10 relative z-10"
      >
        {/* Logo / Titre avec dégradé */}
        <div className="text-center mb-8">
          <div className="inline-block p-3 rounded-xl bg-gradient-to-r from-blue-500 to-fuchsia-500 shadow-lg shadow-fuchsia-500/30 mb-4">
            <span className="text-3xl font-bold text-white">✦</span>
          </div>
          <h1 className="text-3xl font-bold text-white">Bienvenue</h1>
          <p className="text-gray-300 mt-2">Connectez-vous à votre compte</p>
        </div>

        <form onSubmit={handleSignIn} className="space-y-5">
          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-200">Email</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Mail className="h-4 w-4" />
              </span>
              <input
                type="email"
                required
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/50 focus:border-transparent transition-all duration-300"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-gray-200">
                Mot de passe
              </label>
              <Link
                href="/auth/forgot-password"
                className="text-sm text-fuchsia-400 hover:text-fuchsia-300 font-medium transition-colors duration-300"
              >
                Mot de passe oublié ?
              </Link>
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="Votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/50 focus:border-transparent transition-all duration-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-200 transition-colors duration-300"
                aria-label={
                  showPassword
                    ? "Masquer le mot de passe"
                    : "Afficher le mot de passe"
                }
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-fuchsia-500 text-white py-2.5 rounded-xl font-semibold shadow-lg shadow-fuchsia-500/30 hover:shadow-fuchsia-500/50 hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {loading ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>

        <div className="flex items-center my-6 gap-3">
          <span className="h-px flex-1 bg-white/10" />
          <span className="text-gray-400 text-sm font-medium">ou</span>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => handleSocial("github")}
            className="w-full border border-white/20 bg-white/5 text-white py-2.5 rounded-xl hover:bg-white/10 transition-all duration-300 font-medium"
          >
            Continuer avec GitHub
          </button>
          <button
            onClick={() => handleSocial("google")}
            className="w-full border border-white/20 bg-white/5 text-white py-2.5 rounded-xl hover:bg-white/10 transition-all duration-300 font-medium"
          >
            Continuer avec Google
          </button>
        </div>

        <p className="text-center text-sm mt-6 text-gray-300">
          Pas encore de compte ?{" "}
          <Link
            href="/auth/register"
            className="text-fuchsia-400 hover:text-fuchsia-300 font-semibold transition-colors duration-300"
          >
            Inscrivez-vous
          </Link>
        </p>
      </motion.div>

      {/* Styles pour l'animation de respiration */}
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

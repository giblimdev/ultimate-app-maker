// @/app/auth/register/page.tsx
"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { toast } from "sonner";
import { signUp, signIn } from "@/lib/auth/auth-client";
import { Eye, EyeOff, Lock, Upload, X, User } from "lucide-react";
import Image from "next/image";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [image, setImage] = useState(""); // Base64
  const [imagePreview, setImagePreview] = useState(""); // Pour l'aperçu
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // ✅ Conversion de l'image en base64
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Vérifier le type
    if (!file.type.startsWith("image/")) {
      toast.error("Veuillez sélectionner une image valide");
      return;
    }

    // Vérifier la taille (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("L'image est trop grande (max 5MB)");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      const base64String = reader.result as string;
      setImage(base64String);
      setImagePreview(base64String);
    };

    reader.onerror = () => {
      toast.error("Erreur lors de la lecture de l'image");
    };

    reader.readAsDataURL(file);
  };

  // ✅ Supprimer l'image
  const handleRemoveImage = () => {
    setImage("");
    setImagePreview("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== passwordConfirm) {
      toast.error("Les mots de passe ne correspondent pas.");
      return;
    }

    if (password.length < 8) {
      toast.error("Le mot de passe doit contenir au moins 8 caractères");
      return;
    }

    setLoading(true);

    try {
      const { error } = await signUp.email({
        name,
        email,
        password,
        image: image.trim() ? image.trim() : undefined,
      });

      setLoading(false);

      if (error) {
        toast.error(error.message);
      } else {
        toast.success("Compte créé avec succès !");
        setTimeout(() => (window.location.href = "/"), 800);
      }
    } catch (err: unknown) {
      setLoading(false);
      const message =
        err instanceof Error ? err.message : "Erreur lors de l'inscription";
      toast.error(message);
    }
  };

  const handleSocial = async (provider: "github" | "google") => {
    try {
      await signIn.social({ provider });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Erreur OAuth";
      toast.error(message);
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
          <h1 className="text-3xl font-bold text-white">Créer un compte</h1>
          <p className="text-gray-300 mt-2">Rejoignez-nous dès maintenant</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          {/* Nom complet */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-200">
              Nom complet
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <User className="h-4 w-4" />
              </span>
              <input
                type="text"
                required
                placeholder="Jean Dupont"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/50 focus:border-transparent transition-all duration-300"
              />
            </div>
          </div>

          {/* Upload Image */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-200">
              Photo de profil <span className="text-gray-400">(optionnel)</span>
            </label>

            {imagePreview ? (
              <div className="relative w-full h-40 bg-white/5 rounded-xl overflow-hidden border border-white/20">
                <Image
                  src={imagePreview}
                  alt="Aperçu de la photo de profil"
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-2 right-2 p-1.5 bg-red-500/80 backdrop-blur-sm text-white rounded-full hover:bg-red-600 transition-all duration-300"
                  aria-label="Supprimer l'image"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-32 border-2 border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-fuchsia-500/50 transition-all duration-300 bg-white/5 hover:bg-white/10"
              >
                <Upload className="w-8 h-8 text-gray-400 mb-2" />
                <span className="text-sm text-gray-400">
                  Cliquez pour choisir une image
                </span>
                <span className="text-xs text-gray-500 mt-1">
                  Max 5MB - JPG, PNG, GIF
                </span>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-200">Email</label>
            <input
              type="email"
              required
              placeholder="jean@exemple.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/50 focus:border-transparent transition-all duration-300"
            />
          </div>

          {/* Mot de passe */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-200">
              Mot de passe
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="••••••••"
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
            <p className="text-xs text-gray-400 mt-1">Minimum 8 caractères</p>
          </div>

          {/* Confirmation du mot de passe */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-200">
              Confirmer le mot de passe
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type={showPasswordConfirm ? "text" : "password"}
                required
                placeholder="••••••••"
                value={passwordConfirm}
                onChange={(e) => setPasswordConfirm(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/50 focus:border-transparent transition-all duration-300"
              />
              <button
                type="button"
                onClick={() => setShowPasswordConfirm((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-200 transition-colors duration-300"
                aria-label={
                  showPasswordConfirm
                    ? "Masquer la confirmation"
                    : "Afficher la confirmation"
                }
              >
                {showPasswordConfirm ? (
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
            {loading ? "Création en cours..." : "S'inscrire"}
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
          Déjà inscrit ?{" "}
          <Link
            href="/auth/signin"
            className="text-fuchsia-400 hover:text-fuchsia-300 font-semibold transition-colors duration-300"
          >
            Connectez-vous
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

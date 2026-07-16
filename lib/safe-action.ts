// src/lib/safe-action.ts
import { createSafeActionClient } from "next-safe-action";
import { z } from "zod";

export const actionClient = createSafeActionClient({
  // On peut définir un gestionnaire d'erreurs global
  handleServerError(e) {
    // En développement, on affiche l'erreur dans la console
    console.error("Action serveur échouée:", e);

    // En production, tu pourrais logger ça dans Sentry ou autre
    return "Une erreur inattendue est survenue."; // Ce message sera renvoyé au client
  },
});

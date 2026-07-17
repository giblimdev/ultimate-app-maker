//@/app/not-found.tsx

/*
  path :         /app/not-found.tsx
  description :  Page d'erreur 404 globale affichée lorsqu'une route ou un fichier demandé est introuvable.
  role :         Composant UI (Page Next.js). Affiche un message d'erreur 404 centré sur l'écran et propose un bouton redirigeant l'utilisateur vers la page d'accueil.
  functioning :  Rendu automatiquement par le routeur Next.js (App Router) lorsqu'une URL ne correspond à aucun fichier de page valide. Utilise un simple lien (`<Link>`) stylisé en bouton pour le retour à l'accueil.

  imports :
  - import Link from 'next/link'
  - import { Button } from '@/components/ui/button'
  
  exports : 
  - export default function NotFound()
  
  props  : 
  - Aucune (Page racine d'erreur)
  
  usedBy :  
  - Next.js routing system (catch-all 404)
  
  notes :   
  - Affiche systematiquement //@/[path]
  - Affiche et met à jour la description lors de la creation / modification du fichier
*/

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 text-center">
      <h2 className="text-7xl font-bold text-muted-foreground">404</h2>
      <h3 className="text-2xl font-semibold">Page non trouvée</h3>
      <p className="text-muted-foreground max-w-sm">
        Désolé, la page que vous recherchez n'existe pas.
      </p>
      <Button asChild>
        <Link href="/">Retour à l'accueil</Link>
      </Button>
    </div>
  );
}

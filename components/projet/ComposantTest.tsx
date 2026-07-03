// components/projet/Composant/Test.tsx

///type : component
/*role : Composant de test simple */
/*fonctionnement : Affiche "TEST" à l'écran */
//imports []
//exports [Test]
//useby []
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

"use client";

import React from "react";

interface TestProps {
  className?: string;
}

export function Test({ className = "" }: TestProps) {
  return (
    <div className={`p-4 text-2xl font-bold text-blue-600 ${className}`}>
      TEST
    </div>
  );
}

export default Test;

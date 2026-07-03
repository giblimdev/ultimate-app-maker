// app/dev/DecComponentTest.tsx

///type : page
/*role : 
affiche le chemin du composant
le role du composant
la fonction du composant
le code du composant 
l'import du composant
et des exemples d'utilisation du composant
*/
/*fonctionnement : Page de test pour visualiser les composants */
//imports []
//exports [DecComponentTest]
//useby []
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

"use client";

import React from "react";

export default function DecComponentTest() {
  return (
    <div className="p-6 space-y-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold">Bibliothèque de Composants</h1>

      {/* Composant Test */}
      <div className="border rounded-lg p-6 space-y-4">
        <h2 className="text-xl font-semibold">Composant Test</h2>

        {/* Chemin */}
        <div>
          <h3 className="font-medium">Chemin :</h3>
          <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded">
            <span className="text-sm font-mono">
              components/projet/Composant/Test.tsx
            </span>
          </div>
        </div>

        {/* Rôle */}
        <div>
          <h3 className="font-medium">Rôle :</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Composant de test simple
          </p>
        </div>

        {/* Fonction */}
        <div>
          <h3 className="font-medium">Fonction :</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Affiche "TEST" à l'écran
          </p>
        </div>

        {/* Code du composant */}
        <div>
          <h3 className="font-medium">Code :</h3>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded font-mono text-sm overflow-x-auto">
            <pre>{`// components/projet/Composant/Test.tsx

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
    <div className={\`p-4 text-2xl font-bold text-blue-600 \${className}\`}>
      TEST
    </div>
  );
}

export default Test;`}</pre>
          </div>
        </div>

        {/* Import */}
        <div>
          <h3 className="font-medium">Import :</h3>
          <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded font-mono text-sm">
            import {"{ Test }"} from "@/components/projet/Composant/Test";
          </div>
        </div>

        {/* Exemples d'utilisation */}
        <div>
          <h3 className="font-medium">Exemples d'utilisation :</h3>
          <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded font-mono text-sm space-y-2">
            <pre>{`// Exemple 1: Utilisation simple
<Test />

// Exemple 2: Avec classe personnalisée
<Test className="bg-gray-100 rounded-xl p-8 text-center" />

// Exemple 3: Dans une page
import { Test } from "@/components/projet/Composant/Test";

export default function Page() {
  return (
    <div>
      <h1>Ma page</h1>
      <Test />
    </div>
  );
}`}</pre>
          </div>
        </div>

        {/* Rendu visuel */}
        <div>
          <h3 className="font-medium mb-2">Rendu :</h3>
          <div className="p-4 text-2xl font-bold text-blue-600 border rounded">
            TEST
          </div>
        </div>
      </div>
    </div>
  );
}

// app/dev/MyComponnent.tsx

///type : page
/*role : Affiche mes composants, chaque composant est décrit dans un composant */
/*fonctionnement : Page de test pour visualiser les composants */
//imports []
//exports [Mycomponnents]
//useby []
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

import React from "react";
import DevComponentTest from "./tools/DevComponentTest";

function MyComponnents() {
  return (
    <div>
      <div>
        <DevComponentTest />
      </div>
    </div>
  );
}

export default MyComponnents;

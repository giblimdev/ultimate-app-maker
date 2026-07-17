//@/cpmponents/.../Logo.tsx

/*
cres un fichier config a la racine avec 
namePart1="Ultimate", namapart2="App", namePart3="Maker"
calore fist point1 point2 last () creer pour selectionner les couleurs
les donner sont en db
Loge lis et met en fore le nom pour creer le logo

*/
import Link from "next/link";
import React from "react";

export default function Logo() {
  return (
    <Link href="/" aria-label="Accueil">
      Ultimate App Maker
    </Link>
  );
}

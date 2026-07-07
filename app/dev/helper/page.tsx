// app/dev/helper/pages.tsx

//type : Page
/*role : Affiche les composants */
/*fonctionnement :  */
//imports [CommandPalette, visal, up2date]
//exports []
//useby []
//noteIA merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.

import React from "react";
import Up2Date from "./up2date";
import Link from "next/link";
import GraphiqueChart from "../r-d/devHelp/ChartSample";
import ChartSample from "../r-d/devHelp/ChartSample";
import Visual from "./visual";
import CommandPalette from "./CommandPalette";
import DesignSample from "./DesingSample";

function pages() {
  return (
    <>
      <div>
        <CommandPalette />
        <Visual />
        <Up2Date />
        <GraphiqueChart />
        <ChartSample />
        <DesignSample />
      </div>
      <Link href="/dev/r-d/devHelp">Dev Help </Link>
    </>
  );
}

export default pages;

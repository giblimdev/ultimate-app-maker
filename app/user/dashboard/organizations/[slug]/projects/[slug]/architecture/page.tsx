// app/architecture/page.tsx
/* Page d'entrée vers le CRUD des files 
   Pour l'instant, affiche la liste des fichiers depuis filesData.ts
*/
import { architectureData, type ArchitectureFile } from "./filesData";

const statusIcon = (value: boolean) => (
  <span
    className={`inline-block h-3 w-3 rounded-full ${value ? "bg-green-500" : "bg-red-500"}`}
    title={value ? "Oui" : "Non"}
  />
);

export default function ArchitecturePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-950 to-zinc-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Architecture des fichiers
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Liste des fichiers clés du projet AI Software Architect
            </p>
          </div>
          <div className="flex gap-3 text-xs text-zinc-500">
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-green-500"></span> Créé
            </div>
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-red-500"></span> Non créé
            </div>
          </div>
        </div>

        {/* Tableau responsive */}
        <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
          <table className="min-w-full text-sm">
            <thead className="border-b border-zinc-800 bg-zinc-900/80 text-left">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium text-zinc-300">
                  Ordre
                </th>
                <th scope="col" className="px-4 py-3 font-medium text-zinc-300">
                  Fichier
                </th>
                <th scope="col" className="px-4 py-3 font-medium text-zinc-300">
                  Chemin
                </th>
                <th scope="col" className="px-4 py-3 font-medium text-zinc-300">
                  Rôle
                </th>
                <th scope="col" className="px-4 py-3 font-medium text-zinc-300">
                  Description
                </th>
                <th scope="col" className="px-4 py-3 font-medium text-zinc-300">
                  Export
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 font-medium text-zinc-300 text-center"
                >
                  Créé
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 font-medium text-zinc-300 text-center"
                >
                  Dév
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 font-medium text-zinc-300 text-center"
                >
                  Test
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {architectureData.map((file: ArchitectureFile) => (
                <tr
                  key={file.id}
                  className="hover:bg-zinc-800/50 transition-colors"
                >
                  <td className="px-4 py-2 text-zinc-400">{file.order}</td>
                  <td className="px-4 py-2 font-mono text-xs text-indigo-300">
                    {file.nom}
                  </td>
                  <td className="px-4 py-2 font-mono text-xs text-zinc-500">
                    {file.chemin}
                  </td>
                  <td className="px-4 py-2 text-zinc-300">{file.role}</td>
                  <td className="px-4 py-2 text-zinc-400 max-w-md line-clamp-2">
                    {file.description}
                  </td>
                  <td className="px-4 py-2 text-xs text-zinc-500 font-mono">
                    {file.export}
                  </td>
                  <td className="px-4 py-2 text-center">
                    {statusIcon(file.created)}
                  </td>
                  <td className="px-4 py-2 text-center">
                    {statusIcon(file.developped)}
                  </td>
                  <td className="px-4 py-2 text-center">
                    {statusIcon(file.testet)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Résumé rapide */}
        <div className="mt-6 flex flex-wrap gap-4 text-xs text-zinc-500">
          <span>📄 Total fichiers : {architectureData.length}</span>
          <span>
            ✅ Créés : {architectureData.filter((f) => f.created).length}
          </span>
          <span>
            ⚙️ Développés :{" "}
            {architectureData.filter((f) => f.developped).length}
          </span>
          <span>
            🧪 Testés : {architectureData.filter((f) => f.testet).length}
          </span>
        </div>
      </div>
      <div></div>
    </main>
  );
}

// features/team/components/TeamDevFilesDisplay.tsx
"use client";

import { useState, useMemo } from "react";
import { Building2, Search, Filter, X } from "lucide-react";
import { teamFiles } from "./devTeamInfoData";

// Couleurs par type
export const typeColors = {
  page: "bg-blue-100 text-blue-800",
  component: "bg-purple-100 text-purple-800",
  server: "bg-gray-100 text-gray-800",
  action: "bg-orange-100 text-orange-800",
  store: "bg-pink-100 text-pink-800",
  types: "bg-teal-100 text-teal-800",
  validation: "bg-teal-100 text-teal-800",
  mapper: "bg-cyan-100 text-cyan-800",
  constants: "bg-slate-100 text-slate-800",
  generic: "bg-indigo-100 text-indigo-800",
  util: "bg-emerald-100 text-emerald-800",
};

export default function TeamDevFilesDisplay() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  const filteredData = useMemo(() => {
    return teamFiles.filter((f) => {
      const matchSearch =
        f.path.toLowerCase().includes(search.toLowerCase()) ||
        f.role.toLowerCase().includes(search.toLowerCase()) ||
        f.responsibilities.some((r) =>
          r.toLowerCase().includes(search.toLowerCase()),
        );

      const matchType = filterType === "all" || f.type === filterType;

      return matchSearch && matchType;
    });
  }, [search, filterType]);

  const uniqueTypes = Array.from(new Set(teamFiles.map((f) => f.type)));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/50 to-slate-900 p-6 relative">
      {/* Background spheres */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500 rounded-full filter blur-3xl opacity-20 animate-pulse-soft"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-amber-500 rounded-full filter blur-3xl opacity-20 animate-pulse-soft"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl opacity-10 animate-pulse-soft"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-10xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-orange-500/30 transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl text-white shadow-lg shadow-orange-500/25">
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Suivi des fichiers - Module Team
              </h1>
              <p className="text-sm text-gray-400">
                {teamFiles.length} fichiers au total
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 flex flex-wrap items-center gap-4 hover:border-orange-500/30 transition-all duration-300">
          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par chemin, rôle ou responsabilité..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent transition-all"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 appearance-none cursor-pointer"
            >
              <option value="all">Tous les types</option>
              {uniqueTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <button
              onClick={() => {
                setSearch("");
                setFilterType("all");
              }}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-gray-300 hover:text-white transition-all duration-200"
            >
              Réinitialiser
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all duration-300">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-300">
              <thead className="bg-gradient-to-r from-orange-500/10 to-amber-500/10 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 font-medium text-orange-300 w-80">
                    Chemin
                  </th>
                  <th className="px-6 py-4 font-medium text-orange-300 w-52">
                    Rôle
                  </th>
                  <th className="px-6 py-4 font-medium text-orange-300">
                    Responsabilités
                  </th>
                  <th className="px-6 py-4 font-medium text-orange-300 w-32">
                    Type
                  </th>
                  <th className="px-6 py-4 font-medium text-orange-300 min-w-[380px]">
                    Imports / Exports / Note
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredData.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      Aucun fichier ne correspond aux filtres.
                    </td>
                  </tr>
                ) : (
                  filteredData.map((file) => (
                    <tr
                      key={file.path}
                      className="hover:bg-white/5 transition-colors duration-200 group"
                    >
                      <td className="px-6 py-4 font-mono text-gray-100 whitespace-nowrap">
                        {file.path}
                      </td>
                      <td className="px-6 py-4 font-medium text-white">
                        {file.role}
                      </td>
                      <td className="px-6 py-4">
                        <ul className="list-disc list-inside space-y-0.5 text-gray-300">
                          {file.responsibilities.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium border border-white/10 ${
                            typeColors[file.type as keyof typeof typeColors] ||
                            "bg-gray-500/20 text-gray-200"
                          }`}
                        >
                          {file.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-200">
                        {file.imports && file.imports.length > 0 && (
                          <div className="mb-2">
                            <span className="font-semibold text-gray-100">
                              Imports:
                            </span>{" "}
                            <span className="text-sm">
                              {file.imports.join(", ")}
                            </span>
                          </div>
                        )}
                        {file.exports && file.exports.length > 0 && (
                          <div className="mb-2">
                            <span className="font-semibold text-gray-100">
                              Exports:
                            </span>{" "}
                            <span className="text-sm">
                              {file.exports.join(", ")}
                            </span>
                          </div>
                        )}
                        {file.note && (
                          <div>
                            <span className="font-semibold text-gray-100">
                              Note:
                            </span>{" "}
                            <span className="text-sm text-gray-400">
                              {file.note}
                            </span>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Global styles */}
      <style jsx>{`
        @keyframes pulse-soft {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.2;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.4;
          }
        }
        .animate-pulse-soft {
          animation: pulse-soft 8s ease-in-out infinite;
        }

        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #f97316, #f59e0b);
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #fb923c, #fbbf24);
        }
      `}</style>
    </div>
  );
}

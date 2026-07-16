// app/workspace/DockWorkSpacePage.tsx
//
// type: page
// role: Page de présentation du futur tableau de bord Workspace.
//       Elle documente les fonctionnalités prévues (vues, recherche, filtres, DnD)
//       et l'architecture des composants, sans données réelles ni logique interactive.
// fonctionnement:
//   - Composant serveur (pas de 'use client').
//   - Affiche un contenu purement textuel et statique.
//   - Utilise les classes Tailwind adaptées au thème sombre du layout.
//   - Intègre le composant DisplayUser (pour le contexte d’authentification).
// imports:
//   - react
//   - @/components/common/DisplayUser
// exports:
//   - WorkspacePresentationPage (par défaut)
// useby:
//   - Route /workspace (layout racine)
// noteIA: merci de ne pas supprimer les commentaires ci-dessus, ils sont utilisés par l'IA pour comprendre le contexte du fichier et générer du code pertinent.
//

export default function WorkspacePresentationPage() {
  return (
    <div className=" mx-auto max-w-4xl px-6 py-10 text-gray-100">
      {/* En‑tête avec le DisplayUser */}
      <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
        <h1 className="text-3xl font-bold text-white">
          🚀 Présentation du futur Workspace
        </h1>
      </div>

      {/* Bandeau informatif – version sombre */}
      <div className="mb-8 rounded-md bg-blue-900/40 p-4 text-sm text-blue-200 border border-blue-500/30 backdrop-blur-sm">
        <p className="font-semibold">📋 Page de documentation</p>
        <p>
          Cette page présente l’architecture et les fonctionnalités prévues pour
          le tableau de bord <strong className="text-white">/workspace</strong>.
          Aucune donnée réelle n’est affichée ici – il s’agit d’une présentation
          conceptuelle.
        </p>
      </div>

      {/* ------------------------------------------------------------------
      1. OBJECTIF GÉNÉRAL
      ------------------------------------------------------------------- */}
      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-bold text-white">
          1. Objectif général de la page
        </h2>
        <p className="leading-relaxed text-gray-300">
          La page{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
            /workspace
          </code>{" "}
          est le{" "}
          <strong className="text-white">tableau de bord principal</strong> de
          l’utilisateur connecté. Elle lui permet de{" "}
          <strong className="text-white">
            visualiser, rechercher, filtrer, réorganiser
          </strong>{" "}
          l’ensemble de sa hiérarchie de travail :
        </p>
        <div className="mt-3 rounded-md bg-white/5 p-4 text-center font-mono text-sm text-gray-300 border border-white/10 backdrop-blur-sm">
          Workspace → Équipes → Projets → Personas / Epics / User Stories /
          Tâches
        </div>
        <p className="mt-3 leading-relaxed text-gray-300">
          L’utilisateur peut choisir{" "}
          <strong className="text-white">comment</strong> il veut voir ces
          données (vue liste, vue tableau, vue carte) et{" "}
          <strong className="text-white">réorganiser</strong> leurs ordres par
          glisser‑déposer (DnD), quel que soit le mode d’affichage choisi.
        </p>
      </section>

      {/* ------------------------------------------------------------------
      2. FONCTIONNALITÉS DÉTAILLÉES
      ------------------------------------------------------------------- */}
      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-bold text-white">
          2. Fonctionnalités détaillées
        </h2>

        {/* 2.1. Sélecteur de mode d'affichage */}
        <div className="mb-6">
          <h3 className="mb-2 text-xl font-semibold text-white">
            2.1. Sélecteur de mode d’affichage (View Toggle)
          </h3>
          <p className="leading-relaxed text-gray-300">
            Un composant situé en haut à droite de la barre d’outils propose 3 à
            4 icônes ou boutons :
          </p>
          <ul className="mt-2 space-y-2 list-disc pl-6 text-gray-300">
            <li>
              <strong className="text-white">Vue « Liste »</strong> : affichage
              vertical classique, avec indentations pour la hiérarchie.
            </li>
            <li>
              <strong className="text-white">Vue « Tableau / Kanban »</strong> :
              les Workspaces deviennent des colonnes, les Équipes des lignes,
              les Projets des cartes.
            </li>
            <li>
              <strong className="text-white">Vue « Galerie / Cartes »</strong> :
              chaque Workspace est une grande carte avec un aperçu des équipes
              et projets (idéal pour un coup d’œil).
            </li>
            <li>
              <strong className="text-white">
                Vue « Arborescence » (Tree view)
              </strong>{" "}
              : affiche une structure réductible/dépliable comme un explorateur
              de fichiers.
            </li>
          </ul>
          <p className="mt-2 leading-relaxed text-gray-300">
            Le <strong className="text-white">choix est persistant</strong> : il
            est stocké dans les préférences de l’utilisateur (en base ou dans le{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
              localStorage
            </code>
            ) afin qu’il retrouve son affichage favori à chaque connexion.
          </p>
        </div>

        {/* 2.2. Barre de recherche et filtres */}
        <div className="mb-6">
          <h3 className="mb-2 text-xl font-semibold text-white">
            2.2. Barre de recherche et filtres
          </h3>
          <p className="leading-relaxed text-gray-300">
            Un composant regroupant :
          </p>
          <ul className="mt-2 space-y-2 list-disc pl-6 text-gray-300">
            <li>
              <strong className="text-white">
                Champ de recherche textuelle
              </strong>{" "}
              : filtre les Workspaces, Équipes, Projets, Personas, Epics, User
              Stories et Tâches dont le{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                name
              </code>{" "}
              ou la{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                description
              </code>{" "}
              contient le texte saisi.
            </li>
            <li>
              <strong className="text-white">Filtres avancés</strong>{" "}
              (déroulants ou checkbox) :
              <ul className="mt-1 list-disc pl-6">
                <li>
                  Par type d’entité (afficher uniquement les Workspaces, ou
                  uniquement les Projets ayant des Epics, etc.)
                </li>
                <li>
                  Par statut (
                  <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                    ProjectStatus
                  </code>
                  ,{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                    TaskStatus
                  </code>
                  ) – si ces champs sont renseignés.
                </li>
                <li>Par date de création ou de mise à jour.</li>
              </ul>
            </li>
            <li>
              <strong className="text-white">Bouton de réinitialisation</strong>{" "}
              des filtres.
            </li>
          </ul>
          <p className="mt-2 leading-relaxed text-gray-300">
            Le filtrage s’effectue{" "}
            <strong className="text-white">côté client</strong> (sur les données
            déjà chargées) pour une réactivité immédiate, ou bien via des
            paramètres d’URL (
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
              ?search=...&amp;filter=...
            </code>
            ) pour permettre le partage de vue.
          </p>
        </div>

        {/* 2.3. Composants d'affichage des Workspaces */}
        <div className="mb-6">
          <h3 className="mb-2 text-xl font-semibold text-white">
            2.3. Composants d’affichage des Workspaces
          </h3>
          <p className="leading-relaxed text-gray-300">
            On découpe l’affichage en composants réutilisables :
          </p>
          <ul className="mt-2 space-y-2 list-disc pl-6 text-gray-300">
            <li>
              <strong className="text-white">WorkspaceContainer</strong> :
              reçoit la liste des Workspaces (et toutes leurs sous‑entités). Il
              est le seul à contenir la logique de rendu conditionnel selon le
              mode choisi. Il injecte les données dans le composant de vue
              approprié.
            </li>
            <li>
              <strong className="text-white">WorkspaceItem</strong> (ou{" "}
              <strong className="text-white">WorkspaceNode</strong>) :
              représente un élément unique (Workspace, Team, Project, etc.). Son
              apparence change selon le mode (compacte, large, avec ou sans
              détails), mais il conserve toujours les actions communes (ouvrir,
              modifier, supprimer).
            </li>
            <li>
              <strong className="text-white">WorkspaceTree</strong>,{" "}
              <strong className="text-white">WorkspaceList</strong>,{" "}
              <strong className="text-white">WorkspaceBoard</strong>,{" "}
              <strong className="text-white">WorkspaceGallery</strong> : quatre
              composants de présentation{" "}
              <strong className="text-white">purs</strong> qui reçoivent les
              données et les mettent en forme. Ils sont interchangeables grâce à
              l’injection de dépendances.
            </li>
          </ul>
        </div>

        {/* 2.4. Drag & Drop */}
        <div className="mb-6">
          <h3 className="mb-2 text-xl font-semibold text-white">
            2.4. Glisser‑déposer (Drag &amp; Drop) pour réorganiser
          </h3>
          <p className="leading-relaxed text-gray-300">
            <strong className="text-white">Principe fondamental</strong> : la
            réorganisation par DnD est possible{" "}
            <strong className="text-white">sur tous les niveaux</strong> et{" "}
            <strong className="text-white">dans toutes les vues</strong> (liste,
            kanban, galerie, arborescence).
          </p>
          <ul className="mt-2 space-y-2 list-disc pl-6 text-gray-300">
            <li>
              <strong className="text-white">Bibliothèque utilisée</strong> :{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                @dnd-kit/sortable
              </code>{" "}
              (ou{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                react-beautiful-dnd
              </code>
              ), qui permet de gérer aussi bien les listes verticales que les
              grilles.
            </li>
            <li>
              <strong className="text-white">Zones de dépôt</strong> : chaque
              Workspace, Équipe, Projet, Epic, User Story et Tâche est un{" "}
              <em className="text-gray-200">draggable</em>.
            </li>
            <li>
              <strong className="text-white">Comportement</strong> : un
              utilisateur peut glisser une entité{" "}
              <strong className="text-white">avant/après</strong> une autre
              entité de même niveau (ex : déplacer un Projet d’une Équipe à une
              autre, ou réorganiser l’ordre des Epics dans un Projet).
            </li>
            <li>
              <strong className="text-white">Persistance</strong> : dès que le
              glisser‑déposer se termine, un{" "}
              <strong className="text-white">appel API</strong> (Server Action
              ou route API) est déclenché. Il met à jour le champ{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                displayOrder
              </code>{" "}
              (existant dans tous vos modèles) pour tous les éléments impactés,
              en une seule transaction.
            </li>
            <li>
              <strong className="text-white">Optimisme</strong> : l’interface
              réagit immédiatement (mise à jour locale de l’ordre) avant même la
              confirmation du serveur, pour un ressenti fluide. En cas d’erreur,
              l’ordre est restauré.
            </li>
          </ul>
          <p className="mt-2 leading-relaxed text-gray-300">
            <strong className="text-white">Point clé</strong> : comme toutes les
            vues partagent la{" "}
            <strong className="text-white">même source de données</strong> (le
            tableau{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
              workspaces
            </code>{" "}
            trié par{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
              displayOrder
            </code>
            ), un changement d’ordre dans une vue est{" "}
            <strong className="text-white">instantanément répercuté</strong>{" "}
            dans toutes les autres vues. L’utilisateur peut donc passer d’une
            vue à l’autre sans perdre son réagencement personnalisé.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------------
      3. ARCHITECTURE DES FICHIERS
      ------------------------------------------------------------------- */}
      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-bold text-white">
          3. Architecture des fichiers (structure proposée)
        </h2>
        <p className="leading-relaxed text-gray-300">
          Voici l’organisation qui découlera de ces fonctionnalités :
        </p>
        <div className="mt-3 overflow-x-auto rounded-md bg-black/50 p-4 text-sm text-gray-300 border border-white/10 backdrop-blur-sm">
          <pre className="whitespace-pre-wrap font-mono">
            {`app/
└── workspace/
    └── page.tsx                  # (déjà existant) – Orchestrateur principal, chargement initial des données

components/
└── workspace/                    # Dossier dédié à l’écosystème Workspace
    ├── WorkspaceHeader.tsx       # Barre supérieure (titre, DisplayUser, bouton création)
    ├── WorkspaceToolbar.tsx      # Regroupe le sélecteur de vue + la barre recherche/filtres
    ├── WorkspaceContainer.tsx    # Logique de rendu conditionnel (switch sur le mode choisi)
    │
    ├── views/                    # Les différents modes d'affichage
    │   ├── ListView.tsx
    │   ├── BoardView.tsx         # (Kanban)
    │   ├── GalleryView.tsx       # (Cartes)
    │   └── TreeView.tsx          # (Arborescence)
    │
    ├── items/                    # Composants d'un élément individuel
    │   ├── WorkspaceNode.tsx     # Un noeud générique (s'adapte au contexte : Workspace, Team, etc.)
    │   ├── WorkspaceCard.tsx     # Version "carte" pour GalleryView
    │   └── WorkspaceRow.tsx      # Version "ligne" pour ListView
    │
    ├── filters/                  # Composants liés à la recherche
    │   ├── SearchInput.tsx
    │   └── FilterDropdown.tsx
    │
    └── dnd/                      # (Optionnel) Configuration DnD centralisée
        └── DndSortableWrapper.tsx # Wrapper unique qui encapsule les vues et gère les événements de drag

hooks/                            # Logique métier réutilisable
├── useWorkspaceData.ts           # Requête SWR/React-Query pour rafraîchir les données en temps réel
├── useWorkspaceFilters.ts        # Gère l'état de la recherche et des filtres (avec debounce)
└── useWorkspaceDND.ts            # Gère l'état du DnD, l'ordre local, et appelle les Server Actions

lib/actions/workspace/            # Server Actions pour les mutations
├── reorderWorkspace.ts           # Met à jour displayOrder pour Workspace
├── reorderTeam.ts
├── reorderProject.ts
└── reorderEpic.ts               # ... etc, une action générique pourrait aussi être mutualisée`}
          </pre>
        </div>
      </section>

      {/* ------------------------------------------------------------------
      4. FLUX DE DONNÉES ET INTERACTION
      ------------------------------------------------------------------- */}
      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-bold text-white">
          4. Flux de données et interaction
        </h2>
        <ul className="space-y-4 list-disc pl-6 text-gray-300">
          <li>
            <strong className="text-white">
              Chargement initial (page.tsx)
            </strong>{" "}
            :
            <ul className="mt-1 list-disc pl-6">
              <li>
                Récupère l’utilisateur via{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  getConnectedUser()
                </code>
                .
              </li>
              <li>
                Effectue la requête Prisma (avec{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  include
                </code>{" "}
                de toutes les relations) côté serveur.
              </li>
              <li>
                Transmet les données au composant client{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  WorkspaceContainer
                </code>{" "}
                (via un Provider ou en props).
              </li>
            </ul>
          </li>
          <li>
            <strong className="text-white">Changement de vue</strong> :
            <ul className="mt-1 list-disc pl-6">
              <li>L’utilisateur clique sur un icône de vue.</li>
              <li>
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  WorkspaceToolbar
                </code>{" "}
                met à jour un état (ou un cookie).
              </li>
              <li>
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  WorkspaceContainer
                </code>{" "}
                réagit et rend le composant de vue correspondant (
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  ListView
                </code>
                ,{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  BoardView
                </code>
                , etc.) avec les{" "}
                <strong className="text-white">mêmes données</strong>.
              </li>
            </ul>
          </li>
          <li>
            <strong className="text-white">Recherche / Filtrage</strong> :
            <ul className="mt-1 list-disc pl-6">
              <li>
                Saisie dans{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  SearchInput
                </code>
                .
              </li>
              <li>
                Le hook{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  useWorkspaceFilters
                </code>{" "}
                applique un filtre <em className="text-gray-200">memoized</em>{" "}
                sur la liste brute (
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  workspaces
                </code>
                ).
              </li>
              <li>
                La vue reçoit la liste filtrée et se met à jour sans
                rechargement serveur.
              </li>
            </ul>
          </li>
          <li>
            <strong className="text-white">Drag &amp; Drop</strong> :
            <ul className="mt-1 list-disc pl-6">
              <li>
                L’utilisateur glisse un élément vers une nouvelle position.
              </li>
              <li>
                Le hook{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  useWorkspaceDND
                </code>{" "}
                met à jour <em className="text-gray-200">localement</em> le
                tableau des données (ordre).
              </li>
              <li>
                En arrière‑plan, une Server Action est appelée avec le nouvel
                ordre (
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  itemId
                </code>
                ,{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  newIndex
                </code>
                ,{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
                  parentId
                </code>
                ).
              </li>
              <li>
                En cas de succès, les données sont revalidées (via
                SWR/React‑Query) pour garantir la cohérence.
              </li>
              <li>En cas d’échec, l’ordre local est annulé.</li>
            </ul>
          </li>
        </ul>
      </section>

      {/* ------------------------------------------------------------------
      5. POINTS D'ATTENTION
      ------------------------------------------------------------------- */}
      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-bold text-white">
          5. Points d’attention particuliers
        </h2>
        <ul className="space-y-2 list-disc pl-6 text-gray-300">
          <li>
            <strong className="text-white">Centralisation de l’ordre</strong> :
            le champ{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
              displayOrder
            </code>{" "}
            (déjà présent dans tous vos modèles) est la{" "}
            <strong className="text-white">clé unique</strong> pour l’ordre. Les
            Server Actions ne modifient que ce champ. Aucune logique d’ordre
            n’est stockée dans le frontend.
          </li>
          <li>
            <strong className="text-white">Performance</strong> : pour éviter un
            re‑render massif à chaque frappe dans la recherche, un{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
              debounce
            </code>{" "}
            (300ms) est appliqué sur le filtre.
          </li>
          <li>
            <strong className="text-white">Accessibilité</strong> : le DnD doit
            être utilisable au clavier (via{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">
              @dnd-kit
            </code>{" "}
            qui le gère nativement). Les filtres et le sélecteur de vue doivent
            être clairement labellisés.
          </li>
        </ul>
      </section>

      {/* Pied de page */}
      <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-gray-400">
        <p>📄 Page de présentation – Évolution du tableau de bord Workspace</p>
        <p className="mt-1">
          Cette documentation évoluera avec le développement des
          fonctionnalités.
        </p>
      </div>
    </div>
  );
}

//@

/*
por mon project de getion de ptojet de l'isee a l'application creee un json de persona (quiserviront a ecrir les epic) et affiche les personna et le role


*/

"use client";
import React, { useState } from "react";

function Persona() {
  // JSON des personas adaptés à Scrum
  const [personas] = useState([
    {
      id: 1,
      role: "Sponsor",
      description:
        "Détenteur de l'idée originale du projet, valide la vision globale.",
      besoins: [
        "Alignement avec la vision",
        "Retour sur investissement",
        "Livraison dans les délais",
      ],
    },
    {
      id: 2,
      role: "Workspace Owner / admin",
      description:
        "Gère l'organisation et les accès au niveau de l'espace de travail (ex: Jira, GitHub, etc.).",
      besoins: [
        "Gestion des permissions",
        "Configuration des outils",
        "Sécurité des données",
      ],
    },
    {
      id: 3,
      role: "Product Owner",
      description:
        "Représente les parties prenantes et gère le Product Backlog. Priorise les fonctionnalités.",
      besoins: [
        "Backlog clair et priorisé",
        "Feedback des utilisateurs",
        "Collaboration avec l'équipe",
      ],
    },
    {
      id: 4,
      role: "Tech Lead",
      description:
        "Garant de l'architecture technique, oriente les choix technologiques et accompagne les développeurs.",
      besoins: [
        "Dette technique maîtrisée",
        "Standards de code définis",
        "Outils de CI/CD performants",
      ],
    },
    {
      id: 5,
      role: "Responsable UI / UX",
      description:
        "Conçoit l'expérience utilisateur et les interfaces graphiques en accord avec la charte graphique.",
      besoins: [
        "Retours utilisateurs (tests)",
        "Collaboration avec les développeurs",
        "Maquettes et design systems à jour",
      ],
    },
    {
      id: 6,
      role: "Scrum Master",
      description:
        "Facilite les processus Scrum, élimine les obstacles et protège l'équipe.",
      besoins: ["Réunions efficaces", "Transparence", "Amélioration continue"],
    },
    {
      id: 7,
      role: "Développeur",
      description:
        "Membre de l'équipe de développement, implémente les fonctionnalités.",
      besoins: [
        "Spécifications claires",
        "Environnement de développement stable",
        "Accès aux outils",
      ],
    },
    {
      id: 8,
      role: "Testeur QA",
      description: "Teste les incréments et valide la qualité des livrables.",
      besoins: [
        "Critères d'acceptation clairs",
        "Environnement de test",
        "Accès aux logs et rapports",
      ],
    },
    {
      id: 9,
      role: "User",
      description:
        "Utilisateur final du produit, utilise les fonctionnalités pour répondre à ses besoins quotidiens.",
      besoins: [
        "Interface intuitive et fluide",
        "Stabilité de l'application",
        "Résolution rapide des bugs",
      ],
    },
    {
      id: 10,
      role: "Visiteur",
      description:
        "Utilisateur non connecté ou potentiel client qui découvre l'application ou le site.",
      besoins: [
        "Processus d'inscription simple",
        "Accès rapide aux informations",
        "Compréhension immédiate de la valeur du produit",
      ],
    },
  ]);

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        maxWidth: "800px",
        margin: "0 auto",
        padding: "20px",
      }}
    >
      <h1 style={{ color: "#2c3e50", textAlign: "center" }}>
        Personas Scrum du Projet
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {personas.map((persona) => (
          <div
            key={persona.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ color: "#3498db", marginTop: 0 }}>{persona.role}</h2>
            <p style={{ color: "#34495e" }}>{persona.description}</p>
            <div style={{ marginTop: "10px" }}>
              <h4 style={{ color: "#27ae60", marginBottom: "5px" }}>
                Besoins :
              </h4>
              <ul style={{ margin: 0, paddingLeft: "20px" }}>
                {persona.besoins.map((besoin, index) => (
                  <li key={index} style={{ color: "#555" }}>
                    {besoin}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Persona;
/*

// JSON complet des personas Scrum pour une application de vente en ligne (E-commerce)
const [personas] = useState([
  {
    id: 1,
    role: "Sponsor / Investisseur",
    description:
      "Détenteur du budget et de l'idée originale du projet, valide la viabilité commerciale de la plateforme d'e-commerce.",
    besoins: [
      "Optimisation du retour sur investissement (ROI)",
      "Alignement stratégique avec la vision d'entreprise",
      "Respect des délais et du budget de développement",
    ],
  },
  {
    id: 2,
    role: "Workspace Owner / Admin technique",
    description:
      "Configure l'espace de travail collaboratif, les permissions et les accès aux outils de gestion du projet (Jira, GitHub, Slack, etc.).",
    besoins: [
      "Gestion simplifiée des rôles et permissions",
      "Sécurité des données et des environnements",
      "Intégration fluide entre les outils de développement",
    ],
  },
  {
    id: 3,
    role: "Product Owner (PO)",
    description:
      "Représente la stratégie commerciale, rédige les User Stories, priorise le Product Backlog pour maximiser la valeur de la plateforme d'e-commerce.",
    besoins: [
      "Backlog structuré et priorisé par la valeur métier",
      "Feedback rapide des utilisateurs et analyses de conversion",
      "Synergie et communication transparente avec l'équipe Scrum",
    ],
  },
  {
    id: 4,
    role: "Tech Lead",
    description:
      "Définit l'architecture de la boutique en ligne (base de données, intégrations de passerelles de paiement, sécurité) et encadre l'équipe technique.",
    besoins: [
      "Standards de code stricts et limitation de la dette technique",
      "Accès à des solutions technologiques robustes et scalables",
      "Processus CI/CD (intégration et déploiement continus) stables",
    ],
  },
  {
    id: 5,
    role: "Responsable UI / UX Design",
    description:
      "Conçoit des parcours d'achat fluides, limite les frictions du tunnel de commande et produit la charte graphique de la boutique.",
    besoins: [
      "Tests utilisateurs réguliers sur les maquettes de tunnel d'achat",
      "Collaboration de proximité avec l'équipe de développement front-end",
      "Design System à jour et cohérent sur tous les formats (Desktop/Mobile)",
    ],
  },
  {
    id: 6,
    role: "Scrum Master (SM)",
    description:
      "Facilite les cérémonies Scrum (Daily, Planning, Rétro, Démo), supprime les obstacles de l'équipe et assure l'amélioration continue.",
    besoins: [
      "Réunions agiles cadencées, courtes et efficaces",
      "Transparence totale des indicateurs de vélocité",
      "Protection de la charge de travail de l'équipe durant les sprints",
    ],
  },
  {
    id: 7,
    role: "Développeur",
    description:
      "Implémente les fonctionnalités techniques de la boutique (catalogue, panier, API de livraison, etc.) et participe à la résolution des anomalies.",
    besoins: [
      "Spécifications fonctionnelles et techniques claires (DOD/DOR définis)",
      "Environnement de développement local stable et identique à la production",
      "Temps dédié à l'écriture de tests unitaires et de refactoring",
    ],
  },
  {
    id: 8,
    role: "Testeur QA (Quality Assurance)",
    description:
      "Valide la conformité des livrables par rapport aux exigences du PO et teste la robustesse de l'application sur différents terminaux.",
    besoins: [
      "Critères d'acceptation précis pour chaque User Story",
      "Environnement de recette (Staging) isolé et fourni en jeux de données",
      "Accès aux logs d'erreurs et aux rapports d'automatisation",
    ],
  },
  {
    id: 9,
    role: "DevOps / SRE",
    description:
      "Gère l'infrastructure Cloud hébergeant l'application de vente, veille au temps de chargement des pages et automatise les déploiements.",
    besoins: [
      "Infrastructure as Code (IaC) et configuration centralisée",
      "Outils de monitoring en temps réel de la charge serveur (périodes de soldes)",
      "Pipelines de déploiement (CI/CD) fluides et sécurisés",
    ],
  },
  {
    id: 10,
    role: "Responsable E-commerce / Gestionnaire de Boutique",
    description:
      "Gère le catalogue de produits, les fiches articles, les stocks, le suivi des commandes clients et applique la stratégie marketing.",
    besoins: [
      "Back-office d'administration intuitif et performant",
      "Rapports et analyses des ventes (Chiffre d'Affaires, paniers moyens) intégrés",
      "Outil de gestion des stocks synchronisé en temps réel",
    ],
  },
  {
    id: 11,
    role: "Customer Success / Support Client",
    description:
      "Gère le service après-vente (SAV), traite les réclamations liées aux livraisons, retours et remboursements de commandes.",
    besoins: [
      "Documentation à jour sur le fonctionnement de la plateforme",
      "Outils internes de diagnostic rapide des commandes d'un client",
      "Canal de remonte directe des bugs prioritaires aux équipes techniques",
    ],
  },
  {
    id: 12,
    role: "Client Connecté (User)",
    description:
      "Utilisateur final enregistré qui navigue, ajoute des produits au panier, passe commande de manière récurrente et consulte son historique.",
    besoins: [
      "Tunnel d'achat fluide avec options de paiement sécurisées (Stripe, PayPal)",
      "Suivi de livraison transparent et gestion simplifiée du profil de compte",
      "Recommandations personnalisées et processus de retour simplifié",
    ],
  },
  {
    id: 13,
    role: "Visiteur non connecté",
    description:
      "Internaute qui découvre la boutique en ligne par des canaux de recherche externe ou réseaux sociaux et explore le catalogue.",
    besoins: [
      "Temps de chargement des pages ultra-rapide",
      "Moteur de recherche de produits interne très performant",
      "Tunnel de paiement en mode 'invité' (sans inscription obligatoire)",
    ],
  },
]);











*/
/*

// JSON des personas Scrum pour une application de restaurant et livraison
const [personas] = useState([
  {
    id: 1,
    role: "Sponsor / Propriétaire du Restaurant",
    description:
      "Détenteur du budget, cherche à augmenter le chiffre d'affaires global en ouvrant un canal numérique efficace (livraison et click & collect).",
    besoins: [
      "Augmentation du volume de commandes et fidélisation",
      "Optimisation des marges (éviter de trop dépendre des agrégateurs tiers)",
      "Statistiques claires sur les ventes et heures de pointe",
    ],
  },
  {
    id: 2,
    role: "Workspace Owner / Admin technique",
    description:
      "Gère l'espace de travail collaboratif de l'équipe produit et attribue les accès aux outils de suivi (Jira, GitHub, Slack, etc.).",
    besoins: [
      "Configuration simplifiée des rôles et sécurité des accès",
      "Centralisation et historique des modifications sur les outils",
      "Stabilité technique de l'infrastructure de gestion",
    ],
  },
  {
    id: 3,
    role: "Product Owner (PO)",
    description:
      "Traduit la vision commerciale de la restauration en fonctionnalités concrètes (gestion de paniers, géolocalisation, temps d'attente réel).",
    besoins: [
      "Backlog priorisé selon l'expérience utilisateur et les contraintes opérationnelles",
      "Feedback sur les performances de commande et taux de paniers abandonnés",
      "Sprints de livraison réguliers avec une équipe alignée",
    ],
  },
  {
    id: 4,
    role: "Tech Lead",
    description:
      "Définit l'architecture de la plateforme (intégration de l'imprimante thermique en cuisine, API de cartographie, passerelle de paiement).",
    besoins: [
      "Sélection de technologiques robustes avec de faibles temps de latence",
      "Architecture modulaire facilitant l'intégration de services tiers (ex: Google Maps, Stripe)",
      "Code propre, documenté et couvert par des tests",
    ],
  },
  {
    id: 5,
    role: "Responsable UI / UX Design",
    description:
      "Conçoit une interface mobile ultra-rapide et visuelle qui donne faim, facilitant la sélection d'options/ingrédients et d'adresses.",
    besoins: [
      "Design axé sur la rapidité d'exécution (commande en moins de 3 clics)",
      "Visualisation claire des produits (belles photos, allergènes, personnalisation d'ingrédients)",
      "Cohérence de l'expérience sur mobile (application et web responsive)",
    ],
  },
  {
    id: 6,
    role: "Scrum Master (SM)",
    description:
      "Garant de la méthodologie Scrum, aide l'équipe à rester concentrée et lève tous les obstacles liés au développement.",
    besoins: [
      "Rituels Scrum rythmés et constructifs",
      "Indicateurs de vélocité et de progression à jour",
      "Résolution rapide des dépendances techniques et fonctionnelles",
    ],
  },
  {
    id: 7,
    role: "Développeur",
    description:
      "Développe l'application client, la console de réception pour la cuisine et l'outil de suivi du livreur (WebSockets, géolocalisation).",
    besoins: [
      "Spécifications fonctionnelles et critères de validation bien définis",
      "Environnement de test fiable intégrant des simulateurs GPS et d'impression",
      "Accès aux frameworks de temps réel (ex: Socket.io) et de cartographie",
    ],
  },
  {
    id: 8,
    role: "Testeur QA (Quality Assurance)",
    description:
      "Teste l'application de bout en bout : de la commande client à la notification de livraison, en passant par l'acceptation en cuisine.",
    besoins: [
      "Scénarios de test clairs intégrant la gestion des pertes de réseau (livreurs)",
      "Dispositifs de test physiques réels (smartphones divers, imprimantes de cuisine)",
      "Rapports d'anomalies détaillés et faciles à reproduire",
    ],
  },
  {
    id: 9,
    role: "DevOps / SRE",
    description:
      "Assure la disponibilité absolue de l'infrastructure Cloud pendant les 'coups de feu' (heures de repas) et gère la mise en production.",
    besoins: [
      "Auto-scaling serveur performant selon la charge temporelle",
      "Système de monitoring et d'alerte en cas de ralentissement de l'application",
      "Déploiement continu sans interruption de service pour les utilisateurs",
    ],
  },
  {
    id: 10,
    role: "Chef de Cuisine / Manager Restaurant",
    description:
      "Utilise l'écran ou l'imprimante de cuisine pour recevoir, préparer et emballer les commandes, ainsi que pour modifier la disponibilité des plats.",
    besoins: [
      "Interface de cuisine ultra-simple, lisible de loin et utilisable avec des mains humides",
      "Bouton d'alerte ou de désactivation rapide d'un ingrédient en rupture",
      "Alerte sonore distinctive pour chaque nouvelle commande reçue",
    ],
  },
  {
    id: 11,
    role: "Livreur",
    description:
      "Utilise l'application mobile dédiée pour accepter des livraisons, trouver l'itinéraire optimal vers le client et valider le dépôt du repas.",
    besoins: [
      "GPS et calcul d'itinéraire précis intégré directement dans l'application",
      "Consommation batterie optimisée et mode sombre automatique pour la nuit",
      "Possibilité d'appeler le client masqué en un clic en cas de problème d'accès",
    ],
  },
  {
    id: 12,
    role: "Customer Success / Support Client (SAV)",
    description:
      "Gère les litiges urgents (livraison en retard, erreur de plat, remboursement rapide) et assiste les livreurs en difficulté.",
    besoins: [
      "Console d'administration avec géolocalisation des livreurs et statut des commandes en direct",
      "Outil de remboursement partiel ou total immédiat et d'envoi de bons d'achat",
      "Historique des échanges téléphoniques et textuels liés à la commande",
    ],
  },
  {
    id: 13,
    role: "Client Affamé (User)",
    description:
      "Utilisateur final qui commande son repas rapidement, personnalise ses ingrédients, suit son livreur en temps réel et mange chaud.",
    besoins: [
      "Recherche intuitive avec filtres précis (temps de préparation, régime alimentaire, allergènes)",
      "Suivi cartographique en direct du livreur et notifications push d'avancement",
      "Moyens de paiement rapides (Apple Pay, Google Pay, enregistrement de carte sécurisé)",
    ],
  },
  {
    id: 14,
    role: "Visiteur / Prospect curieux",
    description:
      "Découvre le menu en ligne via son navigateur, cherche les horaires, l'adresse ou souhaite commander en mode invité.",
    besoins: [
      "Accès au menu complet et aux tarifs clairs sans obligation d'ouvrir un compte",
      "Visualisation rapide de la zone de livraison géographique et du montant minimum d'achat",
      "Processus d'inscription simplifié au moment du passage au paiement",
    ],
  },
]);

*/
/*

// JSON des personas Scrum pour une application de blog moderne
const [personas] = useState([
  {
    id: 1,
    role: "Sponsor / Propriétaire du Média",
    description:
      "Détenteur de la vision éditoriale et commerciale du blog, cherche à maximiser l'audience et à monétiser le trafic.",
    besoins: [
      "Modèles de monétisation efficaces (abonnements payants, publicité, sponsoring)",
      "Croissance régulière du trafic global et du taux d'engagement",
      "Valorisation de la marque à travers une identité visuelle forte",
    ],
  },
  {
    id: 2,
    role: "Workspace Owner / Admin technique",
    description:
      "Gère la plateforme technique, configure les rôles de l'équipe de rédaction et sécurise l'accès à la console d'administration.",
    besoins: [
      "Attribution précise des rôles (Rédacteur, Éditeur, Admin, Modérateur)",
      "Protection contre les cyberattaques (DDoS, injections SQL) et sauvegardes automatiques",
      "Gestion centralisée des clés d'API (outils d'analytics, envoi de newsletters)",
    ],
  },
  {
    id: 3,
    role: "Product Owner (PO)",
    description:
      "Traduit la stratégie du média en fonctionnalités techniques (système de commentaires, newsletter, outils de SEO, éditeur d'articles).",
    besoins: [
      "Backlog priorisé pour optimiser l'expérience de lecture et de rédaction",
      "Données d'utilisation comportementales pour ajuster la roadmap",
      "Coordination fluide avec l'équipe de design et de développement",
    ],
  },
  {
    id: 4,
    role: "Tech Lead",
    description:
      "Garant de la stack technique, s'assure que le blog est ultra-rapide (bon score Web Vitals) et indexable par les moteurs de recherche.",
    besoins: [
      "Architecture de rendu performante (ex: SSR ou SSG avec Next.js/Nuxt)",
      "Base de données optimisée pour des requêtes de recherche rapides",
      "Standards de code élevés pour intégrer facilement de futurs plugins",
    ],
  },
  {
    id: 5,
    role: "Responsable UI / UX Design",
    description:
      "Conçoit une interface de lecture épurée qui valorise le texte, minimise la fatigue visuelle et favorise le temps de lecture.",
    besoins: [
      "Typographies lisibles et gestion fine du mode sombre (Dark Mode)",
      "Parcours utilisateur optimisé pour l'abonnement à la newsletter ou aux offres Premium",
      "Interface d'administration (CMS) simple et intuitive pour les rédacteurs",
    ],
  },
  {
    id: 6,
    role: "Scrum Master (SM)",
    description:
      "Facilite les rituels agiles, veille à éliminer les points de blocage et accompagne l'équipe vers une amélioration continue.",
    besoins: [
      "Cérémonies courtes et orientées vers la résolution de problèmes",
      "Transparence sur les objectifs de chaque cycle de développement",
      "Protection de la bande passante de l'équipe face aux demandes éditoriales urgentes",
    ],
  },
  {
    id: 7,
    role: "Développeur",
    description:
      "Développe l'éditeur d'articles interactif, les widgets de partage, le système de commentaires et les intégrations tierces.",
    besoins: [
      "Maquettes UX interactives et spécifications fonctionnelles claires",
      "Éditeur de texte WYSIWYG/Markdown robuste et facile à personnaliser",
      "Temps alloué aux tests d'accessibilité (normes WCAG/RGAA pour les lecteurs d'écran)",
    ],
  },
  {
    id: 8,
    role: "Testeur QA (Quality Assurance)",
    description:
      "Valide le comportement de l'affichage du blog sur une multitude de navigateurs, de tailles d'écrans mobiles et de tablettes.",
    besoins: [
      "Jeux de données d'articles variés (textes longs, images lourdes, vidéos intégrées, codes embarqués)",
      "Critères d'acceptation stricts pour le responsive design",
      "Outils de test d'affichage cross-browser automatisés",
    ],
  },
  {
    id: 9,
    role: "DevOps / SRE",
    description:
      "S'assure que le blog reste en ligne et rapide, même en cas de pic de trafic soudain (ex: un article qui devient viral sur les réseaux).",
    besoins: [
      "Mise en cache agressive au niveau du CDN (Cloudflare, Vercel)",
      "Surveillance continue de la disponibilité du site et alertes en temps réel",
      "Déploiements automatisés et retours arrière (rollback) instantanés en cas de bug",
    ],
  },
  {
    id: 10,
    role: "Rédacteur / Créateur de contenu",
    description:
      "Rédige et met en page les articles de blog, intègre des médias et planifie les publications.",
    besoins: [
      "Éditeur de texte fluide et sans distraction (sauvegarde automatique en brouillon)",
      "Gestionnaire de fichiers simple pour importer et optimiser les images",
      "Outils d'optimisation SEO intégrés à la rédaction (mots-clés, balises meta)",
    ],
  },
  {
    id: 11,
    role: "Correcteur / Éditeur en chef",
    description:
      "Relit, valide, corrige et planifie les articles rédigés avant leur mise en ligne officielle.",
    besoins: [
      "Système de révision de contenu (historique des modifications, commentaires internes)",
      "Calendrier éditorial visuel pour planifier les publications à l'avance",
      "Flux de travail de validation simple (Brouillon -> En relecture -> Planifié -> Publié)",
    ],
  },
  {
    id: 12,
    role: "Responsable Marketing / Growth Hacker",
    description:
      "Analyse les performances du blog, gère les campagnes d'emailing et optimise l'acquisition d'audience naturelle (SEO).",
    besoins: [
      "Tableau de bord statistique intégré (vues uniques, taux de rebond, articles populaires)",
      "Outil de capture de leads (pop-ups, formulaires de newsletter, téléchargements de PDF)",
      "Génération automatique d'un plan de site (sitemap.xml) et d'un flux RSS propre",
    ],
  },
  {
    id: 13,
    role: "Modérateur",
    description:
      "Gère la communauté dans l'espace commentaires pour préserver un espace de discussion sain et constructif.",
    besoins: [
      "Interface de modération rapide (approuver, rejeter, signaler comme spam, bannir un utilisateur)",
      "Filtre automatique des mots clés abusifs ou des liens suspects",
      "Notifications en temps réel lors de l'apparition de nouveaux commentaires",
    ],
  },
  {
    id: 14,
    role: "Lecteur / Membre connecté (User)",
    description:
      "Utilisateur régulier qui lit les articles, s'abonne à la newsletter, sauvegarde des favoris et participe aux commentaires.",
    besoins: [
      "Espace personnel pour gérer ses abonnements et retrouver ses articles sauvegardés",
      "Système de profil simple pour commenter et interagir avec la communauté",
      "Option de lecture fluide sans publicités intrusives (parcours premium)",
    ],
  },
  {
    id: 15,
    role: "Visiteur anonyme",
    description:
      "Internaute arrivant via Google, les réseaux sociaux ou un lien externe, qui cherche une réponse rapide à sa question.",
    besoins: [
      "Affichage instantané du contenu (pas de temps d'attente)",
      "Bandeau de consentement aux cookies discret et conforme (RGPD)",
      "Navigation facile vers d'autres articles connexes si le sujet l'intéresse",
    ],
  },
]);




*/
/*

// JSON des personas Scrum pour une application de création de livres
const [personas] = useState([
  {
    id: 1,
    role: "Sponsor / Éditeur de la Plateforme",
    description:
      "Propriétaire ou financeur du projet, cherche à attirer des auteurs talentueux, à faciliter l'auto-édition et à monétiser l'outil (abonnements SaaS, services d'impression).",
    besoins: [
      "Modèle de revenus viable (abonnements premium, marketplace de services éditoriaux)",
      "Rétention des utilisateurs grâce à un outil indispensable au quotidien",
      "Statistiques globales sur le volume de mots écrits et les genres populaires",
    ],
  },
  {
    id: 2,
    role: "Workspace Owner / Admin technique",
    description:
      "Gère l'infrastructure de développement et configure les intégrations (solutions cloud, passerelles de paiement, serveurs de stockage).",
    besoins: [
      "Gestion stricte des accès et des rôles au sein de l'équipe produit",
      "Sécurisation maximale des bases de données de manuscrits (propriété intellectuelle)",
      "Intégration fluide des outils de build et de déploiement continu",
    ],
  },
  {
    id: 3,
    role: "Product Owner (PO)",
    description:
      "Traduit les besoins des écrivains en fonctionnalités de gestion de manuscrits (plan de l'œuvre, fiches de personnages, suivi d'objectifs, outils d'export).",
    besoins: [
      "Backlog équilibré entre les fonctionnalités d'écriture pure et les outils collaboratifs",
      "Mesure de l'engagement des utilisateurs (temps d'écriture, taux de complétion de projets)",
      "Sprints axés sur la stabilité du traitement de texte et la simplicité de l'interface",
    ],
  },
  {
    id: 4,
    role: "Tech Lead",
    description:
      "Définit l'architecture permettant de gérer de très longs documents textuels, le versioning (historique des modifications) et la synchronisation en temps réel.",
    besoins: [
      "Technologie robuste pour l'édition de texte fluide sans latence (ex: CRDTs pour la collaboration)",
      "Moteur de rendu d'exportation performant (mises en page complexes en EPUB, PDF, DOCX)",
      "Architecture logicielle supportant le mode hors-ligne natif (IndexedDB/PWA)",
    ],
  },
  {
    id: 5,
    role: "Responsable UI / UX Design",
    description:
      "Conçoit une interface d'écriture épurée, immersive et sans distraction (mode zen), ainsi qu'un outil visuel pour structurer le plan du livre.",
    besoins: [
      "Mode d'écriture 'sans distraction' (Zen Mode) hautement personnalisable",
      "Interface claire pour organiser la structure de l'œuvre (glisser-déposer des chapitres)",
      "Visualisation intuitive du dictionnaire de l'univers et des fiches de personnages",
    ],
  },
  {
    id: 6,
    role: "Scrum Master (SM)",
    description:
      "Facilite la méthodologie agile, élimine les frictions au sein de l'équipe de dev et garantit la régularité des livraisons.",
    besoins: [
      "Planification des sprints basée sur une vélocité d'équipe éprouvée",
      "Animation d'ateliers de résolution de problèmes (rétrospectives)",
      "Protection des développeurs contre les perturbations externes durant le sprint",
    ],
  },
  {
    id: 7,
    role: "Développeur",
    description:
      "Développe le traitement de texte enrichi, le système de gestion des versions, la synchronisation cloud et le tableau de bord de statistiques de l'auteur.",
    besoins: [
      "Maquettes d'interface précises avec tous les états d'édition (survol, sélection, raccourcis clavier)",
      "API de synchronisation et de gestion des conflits hors-ligne bien documentée",
      "Temps dédié à l'optimisation des performances de frappe de texte",
    ],
  },
  {
    id: 8,
    role: "Testeur QA (Quality Assurance)",
    description:
      "S'assure que l'application ne perd aucun caractère écrit, même en cas de coupure réseau brutale, et valide la conformité des fichiers exportés.",
    besoins: [
      "Scénarios de test poussés sur la perte de connexion internet en pleine saisie",
      "Validation de la conformité des fichiers EPUB générés sur liseuses réelles (Kindle, Kobo)",
      "Outils d'automatisation pour tester l'intégrité de documents de plus de 100 000 mots",
    ],
  },
  {
    id: 9,
    role: "DevOps / SRE",
    description:
      "Garantit la haute disponibilité des serveurs de stockage, la sauvegarde incrémentale en temps réel et la sécurité des données des utilisateurs.",
    besoins: [
      "Système de sauvegarde automatique et de restauration granulaire à la seconde près",
      "Infrastructure cloud résiliente avec une très faible latence de base de données",
      "Pipelines CI/CD fluides pour livrer des correctifs urgents sans interruption",
    ],
  },
  {
    id: 10,
    role: "Auteur / Écrivain (User principal)",
    description:
      "Écrit son roman ou son essai sur la plateforme, structure son plan, crée ses fiches de personnages et suit sa progression quotidienne.",
    besoins: [
      "Sauvegarde automatique instantanée et historique des versions (pour pouvoir revenir en arrière)",
      "Statistiques d'écriture motivantes (nombre de mots par jour, temps passé, objectifs)",
      "Interface d'organisation visuelle (tableau de liège pour déplacer ses scènes)",
    ],
  },
  {
    id: 11,
    role: "Co-auteur / Collaborateur",
    description:
      "Écrit à quatre mains avec l'auteur principal ou participe activement à la rédaction de chapitres spécifiques.",
    besoins: [
      "Écriture collaborative en temps réel avec curseurs visibles",
      "Système de permissions clair (propriétaire, éditeur, lecteur seul)",
      "Chat intégré ou système de commentaires contextuels sur le texte",
    ],
  },
  {
    id: 12,
    role: "Correcteur / Éditeur professionnel",
    description:
      "Relit le manuscrit de l'auteur, suggère des reformulations et corrige l'orthographe et la grammaire.",
    besoins: [
      "Mode 'Suivi des modifications' (accepter/refuser les suggestions de texte)",
      "Outils de révision avancés (surlignage, notes de marge, recherche globale)",
      "Exportation et importation transparentes vers/depuis Word (.docx)",
    ],
  },
  {
    id: 13,
    role: "Lecteur Bêta (Beta Reader)",
    description:
      "Lecteur de confiance invité à lire les premiers jets du livre pour donner des retours d'expérience globaux.",
    besoins: [
      "Interface de lecture épurée sur mobile ou tablette sans accès aux outils d'édition",
      "Possibilité de laisser des commentaires ou des notes à des endroits précis du texte",
      "Accès limité aux chapitres choisis par l'auteur",
    ],
  },
  {
    id: 14,
    role: "Maquettiste / Designer de Couverture",
    description:
      "S'occupe de la mise en page finale pour l'impression ou l'auto-édition et configure la couverture du livre.",
    besoins: [
      "Outil d'intégration d'image de couverture aux bonnes dimensions (avec gestion des fonds perdus)",
      "Modèles de mise en page professionnels (styles de paragraphes, lettrines, sauts de page)",
      "Exportation PDF de qualité professionnelle (haute définition 300 DPI) pour l'impression physique",
    ],
  },
]);



*/

/*

// JSON des personas Scrum pour une application de gestion d'hôtel (PMS)
const [personas] = useState([
  {
    id: 1,
    role: "Sponsor / Propriétaire de l'Hôtel",
    description:
      "Investisseur ou propriétaire de l'établissement, cherche à maximiser le taux d'occupation, à augmenter le revenu par chambre disponible (RevPAR) et à digitaliser l'expérience client.",
    besoins: [
      "Tableau de bord financier global (Chiffre d'affaires, RevPAR, taux d'occupation)",
      "Réduction des coûts opérationnels grâce à l'automatisation des tâches",
      "Outils de fidélisation et de gestion de la réputation en ligne",
    ],
  },
  {
    id: 2,
    role: "Workspace Owner / Admin technique",
    description:
      "Gère l'infrastructure logicielle de l'hôtel, configure les intégrations matérielles (serrures connectées, terminaux de paiement) et attribue les accès sécurisés.",
    besoins: [
      "Gestion fine des droits d'accès pour chaque profil d'employé (réception, ménage, direction)",
      "Intégration simplifiée et sécurisée des passerelles de paiement (normes PCI-DSS)",
      "Protocoles de sauvegarde et de sécurité pour protéger les données personnelles des clients (RGPD)",
    ],
  },
  {
    id: 3,
    role: "Product Owner (PO)",
    description:
      "Traduit les besoins opérationnels de l'hôtel en fonctionnalités logicielles (planning interactif, moteur de réservation, facturation, fiches de ménage).",
    besoins: [
      "Backlog priorisé pour optimiser le flux de travail quotidien du personnel hôtelier",
      "Retours réguliers des équipes de terrain (réceptionnistes, gouvernants) pour ajuster les fonctionnalités",
      "Indicateurs clairs sur la fluidité des processus (temps moyen de check-in, rapidité d'attribution des chambres)",
    ],
  },
  {
    id: 4,
    role: "Tech Lead",
    description:
      "Définit l'architecture permettant la synchronisation en temps réel des chambres et l'intégration avec les distributeurs externes via API (Channel Manager).",
    besoins: [
      "Architecture robuste capable de supporter des requêtes d'inventaire simultanées et d'éviter le surbooking",
      "APIs stables et documentées pour se connecter aux Channel Managers (Booking, Expedia, etc.)",
      "Système de traitement asynchrone pour la génération de rapports financiers et de factures complexes",
    ],
  },
  {
    id: 5,
    role: "Responsable UI / UX Design",
    description:
      "Conçoit un planning interactif (graphe de Gantt) ultra-visuel pour la réception et des interfaces mobiles simplifiées pour le personnel de chambre.",
    besoins: [
      "Planning des chambres interactif (Drag & Drop) lisible, ergonomique et rapide à manipuler",
      "Interface mobile 'responsive' épurée pour les équipes en déplacement constant (gouvernantes, techniciens)",
      "Parcours de réservation client en ligne simple et rassurant, optimisé pour mobile",
    ],
  },
  {
    id: 6,
    role: "Scrum Master (SM)",
    description:
      "Facilite les rituels Scrum, supprime les obstacles techniques et veille à ce que l'équipe délivre de la valeur de manière prévisible.",
    besoins: [
      "Rituels agiles rythmés et axés sur l'efficacité de l'équipe",
      "Indicateurs de vélocité fiables pour anticiper les livraisons de modules (ex : module Facturation)",
      "Résolution rapide des dépendances avec des prestataires externes (ex : fournisseurs de serrures)",
    ],
  },
  {
    id: 7,
    role: "Développeur",
    description:
      "Développe le moteur de réservation, le système de génération de factures, l'envoi automatisé de mails et l'application d'entretien des chambres.",
    besoins: [
      "Spécifications fonctionnelles précises (ex : règles complexes de taxes de séjour et de TVA hôtelière)",
      "Environnement de test (Staging) connecté à des simulateurs de cartes de paiement et de serrures",
      "Temps dédié à l'écriture de tests de robustesse pour les processus critiques (calculs de prix, réservations)",
    ],
  },
  {
    id: 8,
    role: "Testeur QA (Quality Assurance)",
    description:
      "Valide tous les flux de l'application : de la création d'une réservation à la facturation finale, en passant par le changement d'état de propreté des chambres.",
    besoins: [
      "Jeux de données de test complets (scénarios de séjours de groupes, extras, annulations)",
      "Outils de test automatique pour valider le calcul des tarifs selon les saisons et promotions",
      "Validation de l'affichage sur les tablettes utilisées par le personnel d'étage",
    ],
  },
  {
    id: 9,
    role: "DevOps / SRE",
    description:
      "Assure la disponibilité 24/7 du système hôtelier (un PMS ne doit jamais s'arrêter) et gère l'infrastructure cloud résiliente.",
    besoins: [
      "Base de données hautement disponible avec réplication en temps réel",
      "Déploiements continus transparents (Zero-Downtime) pour éviter de bloquer la réception de nuit",
      "Système d'alerting ultra-réactif en cas de latence sur l'API de réservation",
    ],
  },
  {
    id: 10,
    role: "Réceptionniste / Agent d'accueil (User opérationnel)",
    description:
      "Gère l'accueil physique des clients, effectue les check-ins/check-outs, attribue les chambres et encaisse les paiements.",
    besoins: [
      "Recherche ultra-rapide de réservations par nom, chambre ou numéro de téléphone",
      "Visualisation instantanée de l'état d'une chambre (propre, occupée, hors service)",
      "Facturation rapide en un clic avec possibilité de diviser la facture (partage de frais)",
    ],
  },
  {
    id: 11,
    role: "Gouvernant(e) / Équipe de ménage (Housekeeping)",
    description:
      "Nettoie les chambres, signale les fins de ménage et remonte les problèmes techniques (ampoule grillée, fuite) au service maintenance.",
    besoins: [
      "Interface mobile simplifiée affichant la liste des chambres à faire par ordre de priorité",
      "Bouton rapide pour passer le statut d'une chambre de 'Sale' à 'Propre' en temps réel",
      "Possibilité d'ajouter une photo et une note pour signaler un dysfonctionnement technique",
    ],
  },
  {
    id: 12,
    role: "Revenue Manager / Directeur d'Hôtel",
    description:
      "Analyse les performances, définit la stratégie tarifaire (Yield Management) et ajuste les prix des chambres en fonction de la demande.",
    besoins: [
      "Outil de tarification dynamique simple (ajustement des prix par saison, jour ou événement)",
      "Rapports détaillés sur le taux d'occupation prévisionnel et les canaux d'acquisition les plus rentables",
      "Possibilité de fermer ou d'ouvrir des catégories de chambres à la vente en un clic",
    ],
  },
  {
    id: 13,
    role: "Client Voyageur (User final)",
    description:
      "Réserve sa chambre en ligne, reçoit ses instructions d'arrivée, effectue un pré-check-in et accède à sa chambre (parfois de manière autonome).",
    besoins: [
      "Tunnel de réservation clair, rapide, sécurisé et disponible dans sa langue",
      "Réception automatique par email/SMS de sa confirmation et de son code d'accès numérique",
      "Possibilité de commander des services additionnels (petit-déjeuner, check-out tardif) depuis son espace",
    ],
  },
  {
    id: 14,
    role: "Technicien de Maintenance",
    description:
      "Reçoit les alertes de pannes signalées par le ménage ou la réception, planifie les réparations et bloque temporairement les chambres si nécessaire.",
    besoins: [
      "Liste claire des tâches de maintenance en attente classées par urgence",
      "Option pour mettre une chambre 'Hors service' (Out of Order) pour qu'elle ne soit pas vendue par erreur",
      "Notification instantanée lors du signalement d'une urgence dans une chambre occupée",
    ],
  },
]);


*/

/*
// JSON des personas Scrum pour une application de promotion des commerces locaux
const [personas] = useState([
  {
    id: 1,
    role: "Sponsor / Initiateur du Projet (Mairie ou Association de commerçants)",
    description:
      "Financeur ou porteur du projet, cherche à dynamiser l'économie locale, à retenir le pouvoir d'achat dans la commune et à moderniser l'image des commerces de proximité.",
    besoins: [
      "Indicateurs globaux de l'activité économique (volume de transactions locales, fréquentation)",
      "Adhésion massive des commerçants et satisfaction des citoyens",
      "Valorisation des initiatives écoresponsables ou des circuits courts du territoire",
    ],
  },
  {
    id: 2,
    role: "Workspace Owner / Admin technique",
    description:
      "Gère les accès globaux de la plateforme, configure l'espace de travail collaboratif de l'équipe et sécurise les données d'annuaire des commerces.",
    besoins: [
      "Gestion granulaire des rôles et des niveaux d'administration (Ville, Commerçant, Client)",
      "Sécurisation des bases de données de géolocalisation et de contacts",
      "Processus d'import/export de données en masse (fichiers SIRET, annuaires officiels)",
    ],
  },
  {
    id: 3,
    role: "Product Owner (PO)",
    description:
      "Traduit la vision politique et commerciale en fonctionnalités concrètes (carte interactive, portefeuille de fidélité, module de prise de rendez-vous).",
    besoins: [
      "Backlog équilibré entre l'expérience utilisateur (B2C) et la simplicité de gestion pour les commerçants (B2B)",
      "Mesure de l'adoption des fonctionnalités de fidélisation et d'annuaire",
      "Priorisation des développements basée sur l'impact d'attractivité territoriale",
    ],
  },
  {
    id: 4,
    role: "Tech Lead",
    description:
      "Définit l'architecture de l'application (PWA, API de cartographie performante, système de notifications push géolocalisées).",
    besoins: [
      "Choix d'une solution de cartographie économique et performante (ex: OpenStreetMap ou Mapbox)",
      "Architecture logicielle fluide pour gérer la synchronisation des calendriers de réservation",
      "Mise en place de protocoles légers pour le chargement rapide des images de produits sur mobile",
    ],
  },
  {
    id: 5,
    role: "Responsable UI / UX Design",
    description:
      "Conçoit une interface mobile engageante pour le grand public et un tableau de bord extrêmement simple et accessible pour les commerçants.",
    besoins: [
      "Design mobile axé sur la découverte (recherche par carte, filtres par catégories intuitifs)",
      "Interface commerçant (Back-office) 'No-Tech' utilisable rapidement depuis un smartphone",
      "Parcours fluide pour la validation d'un tampon de fidélité ou d'un rendez-vous (en moins de 2 clics)",
    ],
  },
  {
    id: 6,
    role: "Scrum Master (SM)",
    description:
      "Assure la fluidité de la méthodologie agile, coache l'équipe sur les rituels et lève les obstacles extérieurs.",
    besoins: [
      "Maintien d'un rythme de sprint soutenu et prévisible",
      "Facilitation de la communication entre les développeurs et les parties prenantes territoriales",
      "Suivi de l'amélioration continue au fil des releases de l'application",
    ],
  },
  {
    id: 7,
    role: "Développeur",
    description:
      "Développe la carte des commerces, le portefeuille de cartes de fidélité dématérialisées (QR Code) et le calendrier de réservation de services.",
    besoins: [
      "Maquettes UX interactives et règles de gestion claires pour les offres promotionnelles",
      "APIs de géolocalisation standardisées et fonctionnelles en arrière-plan (Background Geolocation)",
      "Environnement de test simulant différentes positions GPS et fuseaux horaires",
    ],
  },
  {
    id: 8,
    role: "Testeur QA (Quality Assurance)",
    description:
      "Valide le bon fonctionnement de l'application sur le terrain (notifications de proximité, scan de QR Codes chez le commerçant, réservations).",
    besoins: [
      "Scénarios de tests mobiles complets en conditions réelles (faible réseau dans les boutiques)",
      "Outils de simulation de parcours géographiques pour tester le géofencing",
      "Vérification de la compatibilité du lecteur de QR Code avec une multitude de caméras de smartphones",
    ],
  },
  {
    id: 9,
    role: "DevOps / SRE",
    description:
      "Garantit la stabilité de l'infrastructure cloud lors des campagnes marketing de la ville ou des périodes de fêtes (Noël, soldes).",
    besoins: [
      "Mise en cache efficace des données d'annuaires (qui changent peu)",
      "Auto-scaling réactif pour absorber les pics de trafic lors de l'envoi de notifications push massives",
      "Surveillance de la disponibilité des APIs de cartes et de météo",
    ],
  },
  {
    id: 10,
    role: "Commerçant / Artisan local (User B2B - Produits)",
    description:
      "Gère une boutique physique (boulangerie, mode, épicerie), souhaite attirer de nouveaux clients, valoriser ses stocks/promotions et fidéliser son quartier.",
    besoins: [
      "Publication simplifiée d'offres flash ou de nouveaux produits (photo + prix en 10 secondes)",
      "Outil de fidélité numérique clé en main (carte à tampons ou points par scan de QR Code)",
      "Visibilité accrue sur sa vitrine virtuelle (horaires d'ouverture, adresse, avis locaux)",
    ],
  },
  {
    id: 11,
    role: "Prestataire de services local (User B2B - Rendez-vous)",
    description:
      "Gère une activité de service (coiffeur, esthéticienne, garage, ostéopathe), cherche à optimiser son carnet de rendez-vous et à limiter les rendez-vous manqués.",
    besoins: [
      "Module de prise de rendez-vous en ligne avec rappels automatiques (SMS / Push) pour les clients",
      "Synchronisation bidirectionnelle avec son agenda personnel (Google Calendar, Outlook)",
      "Possibilité de configurer des acomptes ou des frais d'annulation pour éviter les 'No-Show'",
    ],
  },
  {
    id: 12,
    role: "Animateur de réseau / Community Manager (Mairie/Association)",
    description:
      "Modère les contenus, valide l'inscription des nouveaux commerces et anime la plateforme par des campagnes de communication locales.",
    besoins: [
      "Console de modération rapide (validation des fiches commerces, signalements d'avis)",
      "Outil d'envoi de notifications push ciblées par quartier ou par catégorie d'intérêt",
      "Statistiques sur les commerces les plus consultés pour orienter les actions d'animation",
    ],
  },
  {
    id: 13,
    role: "Consommateur Local / Citoyen (User B2C)",
    description:
      "Habitant ou visiteur qui souhaite consommer local, découvrir des artisans, prendre rendez-vous rapidement et centraliser ses avantages fidélité.",
    besoins: [
      "Carte interactive affichant instantanément les commerces ouverts autour de lui",
      "Portefeuille unique de fidélité (plus besoin de stocker 15 cartes en carton dans son portefeuille)",
      "Prise de rendez-vous et suivi de ses réservations depuis un espace unique",
    ],
  },
  {
    id: 14,
    role: "Chargé de Support & Onboarding Commerçants",
    description:
      "Aide les commerçants à configurer leur boutique sur l'application et résout les problèmes techniques ou de facturation.",
    besoins: [
      "Outil d'usurpation d'identité sécurisé (impersonation) pour guider à distance un commerçant sur son profil",
      "Base de connaissances (FAQ, tutoriels vidéos courts) pour faciliter l'autonomie des boutiques",
      "Canal de communication direct (Chat intégré) pour les urgences opérationnelles des pros",
    ],
  },
]);
*/
/*
// JSON des personas Scrum pour une application de To-Do liste moderne & fun
const [personas] = useState([
  {
    id: 1,
    role: "Sponsor / Créateur de l'Application",
    description:
      "Porteur du projet, souhaite créer la To-Do liste la plus engageante du marché, maximiser la rétention des utilisateurs (DAU/MAU) et monétiser via des fonctionnalités Premium (thèmes exclusifs, intégrations avancées, avatars).",
    besoins: [
      "Indicateurs clés d'engagement (taux de complétion des tâches, longueur des streaks)",
      "Modèle économique freemium fluide et attrayant pour convertir les utilisateurs gratuits",
      "Identité de marque forte et décalée pour se démarquer des gestionnaires de tâches classiques et austères",
    ],
  },
  {
    id: 2,
    role: "Workspace Owner / Admin technique",
    description:
      "Gère l'infrastructure technique globale, gère l'accès aux outils de l'équipe (Jira, GitHub, outils d'analytics) et veille à la sécurité des serveurs de synchronisation.",
    besoins: [
      "Sécurité renforcée des comptes utilisateurs (OAuth Google, Apple, mot de passe)",
      "Gestion centralisée et automatisée des clés d'API tierces (outils de push notifications, IA)",
      "Processus clairs pour le respect de la vie privée et de la protection des données (RGPD)",
    ],
  },
  {
    id: 3,
    role: "Product Owner (PO)",
    description:
      "Traduit la vision ludique en fonctionnalités concrètes (système de points d'expérience, barre de progression, widgets d'écran d'accueil, suggestions de tâches par IA).",
    besoins: [
      "Backlog équilibré entre la simplicité d'une To-Do liste classique et la complexité d'un système RPG/gamifié",
      "Priorisation des fonctionnalités générant le plus de dopamine à l'usage (effets sonores, confettis virtuels)",
      "Analyse des retours utilisateurs pour simplifier le flux d'ajout de tâches (la friction doit être minimale)",
    ],
  },
  {
    id: 4,
    role: "Tech Lead",
    description:
      "Garant de la fluidité technique de l'application, s'assure du fonctionnement hors-ligne (offline-first) et de la réactivité instantanée de l'interface.",
    besoins: [
      "Stack technique moderne et performante supportant une synchronisation temps réel sans accroc",
      "Architecture permettant de faire tourner l'application hors-ligne avec réconciliation automatique des données lors de la reconnexion",
      "Moteur d'animations fluide (60 FPS) pour ne pas ralentir les interactions clés",
    ],
  },
  {
    id: 5,
    role: "Responsable UI / UX Design",
    description:
      "Conçoit une interface ultra-visuelle, colorée et moderne. Travaille sur les micro-interactions (retours haptiques, vibrations, animations de swipe pour valider une tâche).",
    besoins: [
      "Création de thèmes visuels variés et personnalisables (mode sombre, pastel, rétro-gaming, cyber-punk)",
      "Design de personnages ou de mascottes qui évoluent en fonction de la productivité de l'utilisateur",
      "Parcours d'onboarding (tutoriel d'accueil) ultra-rapide et interactif",
    ],
  },
  {
    id: 6,
    role: "Scrum Master (SM)",
    description:
      "Facilite le quotidien de l'équipe, supprime les points de blocage et s'assure du maintien d'une ambiance de travail saine et productive (en accord avec l'esprit fun du produit).",
    besoins: [
      "Rituels Scrum dynamiques, courts et engageants pour l'équipe de dev",
      "Suivi de la charge mentale de l'équipe lors des sprints chargés en animations",
      "Résolution rapide des dépendances techniques (ex: validation des applications sur l'App Store / Play Store)",
    ],
  },
  {
    id: 7,
    role: "Développeur",
    description:
      "Développe le moteur de tâches, l'intégration des widgets iOS/Android, le système de streak (jours consécutifs d'utilisation) et les animations de complétion complexes.",
    besoins: [
      "Maquettes animées ultra-précises (ex: fichiers Lottie ou spécifications Framer Motion) pour intégrer les effets visuels",
      "Structure de base de données locale solide (ex: SQLite ou WatermelonDB) pour un accès ultra-rapide aux tâches",
      "Raccourcis clavier globaux et gestes de balayage (swipe) simples à implémenter pour une navigation 'Power User'",
    ],
  },
  {
    id: 8,
    role: "Testeur QA (Quality Assurance)",
    description:
      "S'assure que la To-Do liste ne perd jamais une tâche, valide le comportement des widgets sur différents téléphones et teste l'application en mode avion.",
    besoins: [
      "Scénarios de tests poussés sur les conflits de synchronisation multi-appareils (ex: valider une tâche en même temps sur PC et Mobile)",
      "Validation de l'accessibilité (contraste des couleurs, compatibilité avec les lecteurs d'écran)",
      "Tests d'utilisabilité sur les gestures et la réactivité des boutons tactiles",
    ],
  },
  {
    id: 9,
    role: "DevOps / SRE",
    description:
      "Garantit que les serveurs de synchronisation restent disponibles et ultra-rapides, notamment le matin (pic de connexion pour organiser sa journée) et le soir (bilan des tâches).",
    besoins: [
      "Pipelines d'intégration et de déploiement continu (CI/CD) automatisés pour pousser des correctifs rapidement",
      "Surveillance de la latence des requêtes de synchronisation et mise en cache performante",
      "Sauvegarde quotidienne automatisée des données utilisateurs",
    ],
  },
  {
    id: 10,
    role: "Productif Surchargé (User principal - Profil Organisation)",
    description:
      "Professionnel, étudiant ou parent débordé. Il a besoin d'un outil extrêmement rapide pour vider sa tête, trier ses priorités et automatiser les rappels pour ne plus rien oublier.",
    besoins: [
      "Saisie rapide de tâches (Smart Date Parsing, ex: 'Appeler Jean demain à 14h' crée automatiquement le rappel)",
      "Module IA d'assistance pour découper une tâche intimidante (ex: 'Faire ma déclaration d'impôts' divisé en 5 étapes simples)",
      "Système de priorités clair et filtres intelligents pour ne voir que ce qui est important à l'instant T",
    ],
  },
  {
    id: 11,
    role: "Le Gamer / Productif Gamifié (User principal - Profil Fun)",
    description:
      "Utilisateur qui s'ennuie avec les outils traditionnels et a besoin de récompenses, de niveaux, d'avatars à personnaliser et de combats de boss pour rester motivé.",
    besoins: [
      "Système d'expérience (XP) et de pièces d'or virtuelles à chaque tâche complétée",
      "Série de victoires quotidiennes (Streak) gratifiante pour encourager la régularité",
      "Boutique cosmétique virtuelle pour dépenser ses points durement gagnés (acheter des fonds d'écran, des avatars ou des thèmes)",
    ],
  },
  {
    id: 12,
    role: "Créateur de Défis / Manager d'Équipe (Social)",
    description:
      "Souhaite collaborer avec ses amis, sa famille ou ses collègues pour transformer des projets ou des tâches ménagères en quêtes amusantes partagées.",
    besoins: [
      "Création facile de listes partagées interactives",
      "Défis de groupe ou 'Quêtes collectives' (ex: 'Si tout le monde finit ses tâches de la semaine, on débloque un badge commun')",
      "Mur de réactions (émojis, gifs) pour encourager ou féliciter un coéquipier qui a fini une tâche",
    ],
  },
  {
    id: 13,
    role: "Responsable Marketing / Growth Hacker",
    description:
      "Cherche à rendre l'application virale sur les réseaux sociaux et à créer une communauté d'utilisateurs engagés autour de la marque.",
    besoins: [
      "Bouton de partage esthétique pour publier ses statistiques de productivité (ex: un récapitulatif annuel de type 'Spotify Wrapped')",
      "Programme de parrainage ludique (parrainer un ami débloque un familier ou un skin de widget)",
      "Outils d'analyses pour identifier les fonctionnalités les plus virales de l'application",
    ],
  },
  {
    id: 14,
    role: "Chargé de Support & Modérateur",
    description:
      "Assiste les utilisateurs en cas de bug de synchronisation et s'assure de la modération des propos sur les tableaux de défis partagés publics.",
    besoins: [
      "Console d'administration intuitive pour diagnostiquer l'état d'un compte utilisateur en cas de bug",
      "Outils de modération automatique pour bloquer les mots inappropriés dans les listes partagées publiques",
      "Accès rapide aux logs d'erreurs d'intégration d'agendas tiers (Google Calendar, Outlook)",
    ],
  },
]);
*/

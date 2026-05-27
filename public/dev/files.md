
url
description
import/export



# @/app/

@/app/layout

@/app/page.tsx
   description : 
   hero section
   présentation produit
   fonctionnalités
   pricing
   CTA
   screenshots
   témoignages
   FAQ
## admin
@/app/admin/page.tsx



## auth
@/app/auth/register/page.tsx

@/app/auth/signin/page.tsx
   description : 
      mail
      OAuth
      magic links
      MFA plus tard

@/app/auth/unauthorized/page.tsx

@/app/auth/forgot-password/page.tsx

@/app/auth/reset-password/page.tsx



@/architecture

@/app/bs

@/app/dev

@/app/features

@/app/ux-design



@/app/stack



@/app/user

organisations
/dashboard/organizations
/dashboard/organizations/new
/dashboard/org/[slug]
   Affiche :
   membres
   projets
   activité
   billing
   analytics
/dashboard/org/[slug]/members
   Fonctions :
   inviter membre
   changer rôle
   retirer membre

/dashboard/org/[slug]/settings
   Sections :
   général
   sécurité
   billing
   API keys
   webhooks
   audit logs


projets Liste projets
/dashboard/projects

Filtres :

statut
organisation
favoris
récents
Création projet

/dashboard/projects/new

Wizard recommandé :

Étape 1
nom
organisation
description
Étape 2
stack technique
Étape 3
génération IA


5. Workspace projet

Le cœur de ton application.

Structure générale
/dashboard/project/[slug]

Cette page doit avoir :

sidebar
tabs
AI assistant
command palette
6. Vue Overview
/dashboard/project/[slug]/overview

Affiche :

progression
activité
sprint actif
tâches ouvertes
docs récentes
architecture
métriques IA
7. Présentation produit
/dashboard/project/[slug]/presentation

Basé sur :

Presentation

Contenu :

vision
objectifs
contexte
audience
business strategy
8. Stack technique
/dashboard/project/[slug]/tech-stack

UI :

cartes technologies
diagrammes
dépendances

Sections :

frontend
backend
DB
infra
outils
9. Features
/dashboard/project/[slug]/features

Vue :

kanban
table
roadmap

Fonctions :

priorité
estimation
dépendances
10. User stories
/dashboard/project/[slug]/stories

Très important.

UI type :

Jira
Linear

Chaque story :

critères acceptation
points
fichiers liés
IA
11. Base de données
/dashboard/project/[slug]/database

Une des pages les plus puissantes.
tâches assignées
messagerie
notifications
activité

@/app/user/profile\*\*

@/app/user/settings\*\*

@/app/user/notifications\*\*

@/app/user/help\*\*


@/app/public







@/app/globals.css



# @/components

@/components/common

@/components/common/GoHome.tsx



@/components/layout

@/components/layout/footer

@/components/layout/footer/Footer.tsx

@/components/layout/header

@/components/layout/header/Header.tsx

@/components/layout/header/Logo.tsx

@/components/layout/header/MainNavData.tsx

@/components/layout/header/UserMenu.tsx





# @/lib/



@/lib/auth

@/lib/auth/auth-client.ts

@/lib/auth/auth.ts





@/lib/generated/prisma/client.ts

@/lib/prisma.ts

@/lib/utils.ts



@/prisma/schema.prisma



# @/api

@/api/\[...]/auth/route.ts


12. UX/UI
/dashboard/project/[slug]/design

Contenu :

design system
couleurs
composants
mockups
Figma embeds
13. Gestion fichiers
/dashboard/project/[slug]/files

Style :

VSCode explorer
arbre hiérarchique

Fonctions :

dossiers
drag/drop
dépendances
tags
previews
14. Dépendances architecture
/dashboard/project/[slug]/architecture

Très important pour ton concept.

Graph :

fichiers
services
APIs
dépendances

Visualisation :

DAG
Mermaid
Cytoscape
15. Sprint board
/dashboard/project/[slug]/sprints
Sprint détail
/dashboard/project/[slug]/sprints/[id]

Avec :

backlog
vélocité
burn down
kanban
16. Tâches
/dashboard/project/[slug]/tasks

Modes :

table
kanban
calendrier
timeline
Tâche détail
/dashboard/project/[slug]/tasks/[id]

Avec :

commentaires
historique
fichiers
IA
assignation
time tracking
17. AI Workspace

Le différenciateur principal.

Assistant IA
/dashboard/project/[slug]/ai

Fonctions :

génération architecture
génération Prisma
génération API
génération docs
génération UI
Chat IA
/dashboard/project/[slug]/ai/chat/[id]

Style :

ChatGPT
Claude
Cursor
Générations IA
/dashboard/project/[slug]/ai/history

Historique :

prompts
coûts
tokens
résultats
18. Documentation
/dashboard/project/[slug]/docs

Style :

Notion
Obsidian

Sections :

architecture
API
onboarding
ADR
guides
19. Commentaires / collaboration
/dashboard/project/[slug]/activity

Affiche :

commentaires
logs
changements
mentions
20. Paramètres projet
/dashboard/project/[slug]/settings

Sections :

général
membres
permissions
danger zone
exports
intégrations
21. Notifications
/dashboard/notifications
22. Profil utilisateur
/dashboard/profile
23. API keys
/dashboard/settings/api-keys
24. Billing SaaS
/dashboard/billing
25. Admin panel (important)
/admin

Pour :

modération
analytics
utilisateurs
quotas
monitoring IA

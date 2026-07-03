// app/dev/schema/page.tsx

"use client";

import React from "react";
import {
  Users,
  Building2,
  UserCircle,
  Key,
  Lock,
  Shield,
  GitBranch,
  FolderKanban,
  MessageSquare,
  Bell,
  FileText,
  Calendar,
  MessageCircle,
  Wrench,
  Database,
  BarChart3,
  Settings,
  Link2,
  Plus,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Clock,
  Star,
  GitPullRequest,
  Package,
  Layers,
  Grid3x3,
  List,
} from "lucide-react";

function SchemaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Database className="w-8 h-8 text-orange-500" />
              Schema Architecture
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Structure de données de l&apos;application
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium">
              v1.0
            </span>
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-sm font-medium">
              12 tables
            </span>
          </div>
        </header>

        {/* Vision d'ensemble */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-800/50 p-4">
            <div className="text-2xl font-bold text-orange-600">6</div>
            <div className="text-sm text-gray-500">Modules</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-800/50 p-4">
            <div className="text-2xl font-bold text-blue-600">23</div>
            <div className="text-sm text-gray-500">Tables</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-800/50 p-4">
            <div className="text-2xl font-bold text-purple-600">45</div>
            <div className="text-sm text-gray-500">Relations</div>
          </div>
        </div>

        {/* Modules */}
        <div className="space-y-6">
          {/* Module 1: Fondation */}
          <ModuleCard
            number="1"
            title="Fondation"
            icon={Building2}
            color="from-blue-500 to-blue-600"
            tables={[
              "User",
              "Session",
              "Account",
              "Workspace",
              "Membership",
              "Role",
              "Permission",
              "RolePermission",
              "Team",
              "TeamMember",
              "Invitation",
            ]}
            description="Authentification, organisation et gestion des accès"
          />

          {/* Module 2: Project */}
          <ModuleCard
            number="2"
            title="Project"
            icon={FolderKanban}
            color="from-purple-500 to-purple-600"
            tables={[
              "Project",
              "ProjectMember",
              "Status",
              "Label",
              "Milestone",
            ]}
            description="Gestion des projets et de leur cycle de vie"
          />

          {/* Module 3: Task */}
          <ModuleCard
            number="3"
            title="Task"
            icon={CheckCircle}
            color="from-green-500 to-green-600"
            tables={[
              "Task",
              "Comment",
              "Attachment",
              "Activity",
              "Notification",
            ]}
            description="Suivi des tâches, commentaires et notifications"
          />

          {/* Module 4: Business */}
          <ModuleCard
            number="4"
            title="Business"
            icon={Package}
            color="from-orange-500 to-orange-600"
            tables={[
              "Brand",
              "Client",
              "Invoice",
              "File",
              "Storage",
              "Audit",
              "Log",
            ]}
            description="Gestion des marques, clients et facturation"
          />

          {/* Module 5: Collaboration */}
          <ModuleCard
            number="5"
            title="Collaboration"
            icon={MessageCircle}
            color="from-rose-500 to-rose-600"
            tables={[
              "Calendar",
              "Chat",
              "Wiki",
              "Automation",
              "APIKeys",
              "Webhooks",
            ]}
            description="Outils de collaboration et d'intégration"
          />
        </div>

        {/* Vue d'ensemble des relations */}
        <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl text-white shadow-lg shadow-indigo-500/25">
              <GitBranch className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Relations clés
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <RelationCard
              from="User"
              to="Workspace"
              type="1:N"
              via="Membership"
              description="Un user peut avoir plusieurs workspaces via ses membreships"
            />
            <RelationCard
              from="Workspace"
              to="Team"
              type="1:N"
              via="Team"
              description="Un workspace peut avoir plusieurs teams"
            />
            <RelationCard
              from="Workspace"
              to="Project"
              type="1:N"
              via="Project"
              description="Un workspace peut avoir plusieurs projets"
            />
            <RelationCard
              from="Team"
              to="User"
              type="N:N"
              via="TeamMember"
              description="Une team peut avoir plusieurs users, un user peut être dans plusieurs teams"
            />
            <RelationCard
              from="User"
              to="Role"
              type="1:1"
              via="Membership"
              description="Un user a un rôle par workspace via sa membership"
            />
            <RelationCard
              from="Role"
              to="Permission"
              type="N:N"
              via="RolePermission"
              description="Un rôle peut avoir plusieurs permissions, une permission peut être assignée à plusieurs rôles"
            />
          </div>
        </section>

        {/* Légende */}
        <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6">
          <h3 className="font-medium text-gray-900 dark:text-white mb-3">
            📌 Légende
          </h3>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-blue-500"></div>
              <span className="text-gray-600 dark:text-gray-400">
                Module Fondation
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-purple-500"></div>
              <span className="text-gray-600 dark:text-gray-400">
                Module Project
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-500"></div>
              <span className="text-gray-600 dark:text-gray-400">
                Module Task
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-orange-500"></div>
              <span className="text-gray-600 dark:text-gray-400">
                Module Business
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-rose-500"></div>
              <span className="text-gray-600 dark:text-gray-400">
                Module Collaboration
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// ==================== COMPOSANTS ====================

function ModuleCard({
  number,
  title,
  icon: Icon,
  color,
  tables,
  description,
}: {
  number: string;
  title: string;
  icon: React.ElementType;
  color: string;
  tables: string[];
  description: string;
}) {
  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-xl hover:shadow-lg transition-all">
      <div className="flex items-start gap-4">
        <div
          className={`p-3 bg-gradient-to-br ${color} rounded-xl text-white shadow-lg`}
        >
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <span className="text-xs font-mono text-gray-400">
              Module {number}
            </span>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {title}
            </h3>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
            {description}
          </p>
          <div className="flex flex-wrap gap-2">
            {tables.map((table) => (
              <span
                key={table}
                className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs font-mono text-gray-700 dark:text-gray-300"
              >
                {table}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RelationCard({
  from,
  to,
  type,
  via,
  description,
}: {
  from: string;
  to: string;
  type: string;
  via: string;
  description: string;
}) {
  return (
    <div className="p-4 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 dark:from-indigo-950/20 dark:to-purple-950/20 rounded-xl border border-indigo-100/50 dark:border-indigo-800/30">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-mono font-medium text-gray-900 dark:text-white">
            {from}
          </span>
          <span className="text-xs text-indigo-500">({type})</span>
        </div>
        <ArrowRight className="w-4 h-4 text-gray-400" />
        <div className="flex items-center gap-2">
          <span className="text-sm font-mono font-medium text-gray-900 dark:text-white">
            {to}
          </span>
        </div>
      </div>
      <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        via{" "}
        <span className="font-mono text-indigo-600 dark:text-indigo-400">
          {via}
        </span>
      </div>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        {description}
      </p>
    </div>
  );
}

export default SchemaPage;

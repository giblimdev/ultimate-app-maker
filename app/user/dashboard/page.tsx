//@/app/user/dashboard/page.tsx
/*
 This is the main page for the user dashboard. It will display an overview of the user's projects and organizations, 
 and provide links to manage them.
 */
// app/user/dashboard/page.tsx
import Link from "next/link";
import { redirect } from "next/navigation";
import { getConnectedUser } from "@/utils/GetConnectedUser";
import prisma from "@/lib/prisma";

export default async function DashboardPage() {
  const user = await getConnectedUser();
  if (!user) redirect("/auth/signin");

  // Récupération des organisations dont l'utilisateur est membre
  const memberships = await prisma.organizationMember.findMany({
    where: { userId: user.id },
    include: {
      organization: {
        include: {
          projects: {
            take: 3,
            orderBy: { updatedAt: "desc" },
            select: {
              id: true,
              title: true,
              slug: true,
              status: true,
              updatedAt: true,
            },
          },
        },
      },
    },
    orderBy: { joinedAt: "desc" },
  });

  // Récupération des tâches assignées récentes (pour widget)
  const recentTasks = await prisma.task.findMany({
    where: { assigneeId: user.id, status: { not: "DONE" } },
    take: 5,
    orderBy: { updatedAt: "desc" },
    include: { project: { select: { title: true, slug: true } } },
  });

  const organizations = memberships.map((m) => m.organization);
  const totalProjects = organizations.reduce(
    (sum, org) => sum + org.projects.length,
    0,
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Tableau de bord</h1>
          <p className="text-gray-600 mt-1">
            Bienvenue, {user.name || user.email}
          </p>
        </div>
        <Link
          href="/user/dashboard/organizations/newOrg"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          + Nouvelle organisation
        </Link>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-lg font-medium text-gray-500">Organisations</h3>
          <p className="text-3xl font-bold mt-2">{organizations.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-lg font-medium text-gray-500">Projets (total)</h3>
          <p className="text-3xl font-bold mt-2">{totalProjects}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-lg font-medium text-gray-500">Tâches en cours</h3>
          <p className="text-3xl font-bold mt-2">{recentTasks.length}</p>
        </div>
      </div>

      {/* Organisations et projets */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Vos organisations</h2>
        {organizations.length === 0 ? (
          <div className="bg-gray-50 p-8 text-center rounded-lg border">
            <p className="text-gray-600">
              Vous n’êtes membre d’aucune organisation.
            </p>
            <Link
              href="/user/dashboard/organizations/newOrg"
              className="mt-3 inline-block text-blue-600 hover:underline"
            >
              Créer votre première organisation →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {organizations.map((org) => (
              <div
                key={org.id}
                className="bg-white p-5 rounded-xl shadow-sm border"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold">{org.name}</h3>
                    {org.description && (
                      <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                        {org.description}
                      </p>
                    )}
                  </div>
                  <Link
                    href={`/dashboard/organizations/${org.slug}`}
                    className="text-blue-600 hover:underline text-sm"
                  >
                    Gérer →
                  </Link>
                </div>

                {/* Projets récents de cette organisation */}
                {org.projects.length > 0 ? (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-700">
                      Projets récents
                    </p>
                    <ul className="mt-2 space-y-1">
                      {org.projects.map((project) => (
                        <li key={project.id}>
                          <Link
                            href={`/dashboard/projects/${project.slug}`}
                            className="text-sm text-gray-800 hover:text-blue-600 flex justify-between"
                          >
                            <span>{project.title}</span>
                            <span className="text-xs text-gray-400">
                              {project.status}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {org.projects.length === 3 && (
                      <Link
                        href={`/dashboard/organizations/${org.slug}/projects`}
                        className="text-xs text-blue-500 mt-2 inline-block"
                      >
                        Voir tous les projets →
                      </Link>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-gray-400 mt-3">
                    Aucun projet pour le moment.
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tâches récentes */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">
          Tâches qui vous sont assignées
        </h2>
        {recentTasks.length === 0 ? (
          <div className="bg-gray-50 p-6 text-center rounded-lg border">
            <p className="text-gray-600">Aucune tâche assignée.</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Tâche
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Projet
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Priorité
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentTasks.map((task) => (
                  <tr key={task.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {task.title}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <Link
                        href={`/dashboard/projects/${task.project.slug}`}
                        className="hover:text-blue-600"
                      >
                        {task.project.title}
                      </Link>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          task.status === "TODO"
                            ? "bg-gray-100 text-gray-800"
                            : task.status === "IN_PROGRESS"
                              ? "bg-blue-100 text-blue-800"
                              : task.status === "REVIEW"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                        }`}
                      >
                        {task.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          task.priority === "LOW"
                            ? "bg-gray-100"
                            : task.priority === "MEDIUM"
                              ? "bg-blue-100"
                              : task.priority === "HIGH"
                                ? "bg-orange-100"
                                : "bg-red-100"
                        }`}
                      >
                        {task.priority}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

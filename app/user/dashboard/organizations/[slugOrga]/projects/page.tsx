//@/app/user/dashboard/projects/page.tsx
// app/user/dashboard/projects/page.tsx
import Link from "next/link";
import { redirect } from "next/navigation";
import { getConnectedUser } from "@/utils/GetConnectedUser";
import prisma from "@/lib/prisma";

export default async function ProjectsPage() {
  const user = await getConnectedUser();
  if (!user) redirect("/auth/signin");

  // Récupérer les organisations de l'utilisateur
  const memberships = await prisma.organizationMember.findMany({
    where: { userId: user.id },
    select: { organizationId: true },
  });
  const orgIds = memberships.map((m) => m.organizationId);

  // Récupérer tous les projets de ces organisations
  const projects = await prisma.project.findMany({
    where: { organizationId: { in: orgIds } },
    include: {
      organization: {
        select: { name: true, slug: true },
      },
      createdBy: {
        select: { name: true, email: true },
      },
      tasks: {
        select: { id: true },
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  // Statistiques par statut
  const stats = {
    DRAFT: projects.filter((p) => p.status === "DRAFT").length,
    ACTIVE: projects.filter((p) => p.status === "ACTIVE").length,
    ARCHIVED: projects.filter((p) => p.status === "ARCHIVED").length,
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Projets</h1>
        <Link
          href="/user/dashboard/organizations"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          + Nouveau projet
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-4 rounded shadow-sm border">
          <p className="text-sm text-gray-500">Brouillon</p>
          <p className="text-2xl font-bold">{stats.DRAFT}</p>
        </div>
        <div className="bg-white p-4 rounded shadow-sm border">
          <p className="text-sm text-gray-500">Actif</p>
          <p className="text-2xl font-bold">{stats.ACTIVE}</p>
        </div>
        <div className="bg-white p-4 rounded shadow-sm border">
          <p className="text-sm text-gray-500">Archivé</p>
          <p className="text-2xl font-bold">{stats.ARCHIVED}</p>
        </div>
      </div>

      {/* Liste des projets */}
      {projects.length === 0 ? (
        <div className="bg-gray-50 p-8 text-center rounded border">
          <p className="text-gray-600">Aucun projet trouvé.</p>
          <p className="text-sm mt-2">
            Commencez par créer une organisation puis un projet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white p-5 rounded-xl shadow-sm border"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold">{project.title}</h2>
                  <p className="text-sm text-gray-500">
                    {project.organization.name}
                  </p>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    project.status === "ACTIVE"
                      ? "bg-green-100 text-green-800"
                      : project.status === "DRAFT"
                        ? "bg-gray-100 text-gray-800"
                        : "bg-red-100 text-red-800"
                  }`}
                >
                  {project.status}
                </span>
              </div>
              {project.description && (
                <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                  {project.description}
                </p>
              )}
              <div className="mt-4 flex justify-between items-center text-sm">
                <div>
                  <span className="text-gray-500">Tâches :</span>{" "}
                  {project.tasks.length}
                </div>
                <div>
                  <span className="text-gray-500">Créé par :</span>{" "}
                  {project.createdBy.name || project.createdBy.email}
                </div>
              </div>
              <div className="mt-4">
                <Link
                  href={`/dashboard/projects/${project.slug}`}
                  className="text-blue-600 hover:underline text-sm"
                >
                  Voir détails →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

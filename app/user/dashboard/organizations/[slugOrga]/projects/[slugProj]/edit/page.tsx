//@/app/user/dashboard/organizations/[slugOrga]/projects/[slugProj]/edit/page.tsx
/*

*/
import { getConnectedUser } from "@/utils/GetConnectedUser";
import { ProjectForm } from "@/components/projet/ProjectForm";
import prisma from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";

export default async function EditProjectPage({
  params,
}: {
  params: { slugOrga: string; slugProj: string };
}) {
  const user = await getConnectedUser();
  if (!user) redirect("/auth/signin");

  const organization = await prisma.organization.findUnique({
    where: { slug: params.slugOrga },
  });
  if (!organization) notFound();

  const project = await prisma.project.findFirst({
    where: { slug: params.slugProj, organizationId: organization.id },
  });
  if (!project) notFound();

  // Vérifier les droits (OWNER, ADMIN, MANAGER ou créateur du projet)
  const member = await prisma.organizationMember.findFirst({
    where: {
      userId: user.id,
      organizationId: organization.id,
      role: { in: ["OWNER", "ADMIN", "MANAGER"] },
    },
  });
  if (!member && project.createdById !== user.id) {
    return <div>Permission refusée</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Modifier le projet</h1>
      <ProjectForm
        mode="edit"
        organizationId={organization.id}
        userId={user.id}
        initialData={{
          id: project.id,
          title: project.title,
          slug: project.slug,
          description: project.description || "",
          status: project.status,
        }}
      />
    </div>
  );
}

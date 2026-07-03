// app/user/dashboard/organizations/[slugOrga]/projects/newProj/page.tsx
import { getConnectedUser } from "@/utils/GetConnectedUser";
import { ProjectForm } from "@/components/projet/ProjectForm";
import  prisma  from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";

export default async function NewProjectPage({
  params,
}: {
  params: { slugOrga: string };
}) {
  const user = await getConnectedUser();
  if (!user) redirect("/auth/signin");

  const organization = await prisma.organization.findUnique({
    where: { slug: params.slugOrga },
    include: { members: { where: { userId: user.id } } },
  });
  if (!organization || organization.members.length === 0) notFound();

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Nouveau projet</h1>
      <ProjectForm
        mode="create"
        organizationId={organization.id}
        userId={user.id}
      />
    </div>
  );
}

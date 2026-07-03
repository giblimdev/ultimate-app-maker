// app/user/dashboard/organizations/newOrg/page.tsx
import { redirect } from "next/navigation";
import { getConnectedUser } from "@/utils/GetConnectedUser";
import { OrganizationForm } from "@/components/organization/OrganizationForm";

export default async function NewOrganizationPage() {
  const user = await getConnectedUser();
  if (!user) redirect("/auth/signin");

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">
        Créer une nouvelle organisation
      </h1>
      <OrganizationForm mode="create" userId={user.id} />
    </div>
  );
}

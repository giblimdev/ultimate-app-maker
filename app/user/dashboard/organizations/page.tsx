// @/app/user/dashboard/organizations/page.tsx
/*
 This is the main page for the organizations section of the user dashboard.
 * It will display a list of organizations that the user is a part of, and provide links to create new organizations or manage existing ones.
 */

// app/user/dashboard/organizations/page.tsx
import Link from 'next/link';
import { getConnectedUser } from '@/utils/GetConnectedUser';
import { redirect } from 'next/navigation';

export default async function OrganizationsPage() {
  const user = await getConnectedUser();

  if (!user) {
    redirect('/auth/signin'); // ou afficher un message d'erreur
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Organisations</h1>

      <div className="mb-6 p-4 border rounded-lg bg-gray-50">
        <h2 className="text-lg font-semibold">Utilisateur connecté</h2>
        <p>
          <strong>Nom :</strong> {user.name || 'Non renseigné'}
        </p>
        <p>
          <strong>Email :</strong> {user.email}
        </p>
        <p>
          <strong>Rôles :</strong> {user.roles?.join(', ') || 'USER'}
        </p>
      </div>

      <Link
        href="/user/dashboard/organizations/newOrg"
        className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        + Créer une organisation
      </Link>
    </div>
  );
}
//@/components/common/DisplayUser.tsx

/*
role bandeau affichant le user connecté. si non message Se connecter  vers //@/app/auth/singin
utilise :
//@/utils/GetConnectedUser.ts

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";

export async function getConnectedUser() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    return session?.user ?? null;
  } catch (error) {
    console.error("Erreur session:", error);
    return null;
  }
}

*/

//@/components/common/DisplayUser.tsx

import Link from "next/link";
import Image from "next/image";
import { getConnectedUser } from "@/utils/GetConnectedUser";

export default async function DisplayUser() {
  const user = await getConnectedUser();

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/auth/signin"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Se connecter
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-3 py-2 shadow-sm">
      {user.image ? (
        <Image
          src={user.image}
          alt={user.name || "Avatar"}
          width={32}
          height={32}
          className="rounded-full object-cover"
        />
      ) : (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300 text-sm font-semibold text-gray-700">
          {user.name?.charAt(0).toUpperCase() || "?"}
        </div>
      )}
      <div className="flex flex-col text-sm leading-tight">
        <span className="font-medium text-gray-900">
          {user.name || "Utilisateur"}
        </span>
        <span className="text-xs text-gray-500">{user.email}</span>
      </div>
    </div>
  );
}

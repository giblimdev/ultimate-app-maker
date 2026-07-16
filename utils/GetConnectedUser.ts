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

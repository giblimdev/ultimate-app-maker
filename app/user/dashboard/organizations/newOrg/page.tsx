// app/user/dashboard/organizations/newOrg/page.tsx
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getConnectedUser } from "@/utils/GetConnectedUser";
import { slugify } from "@/utils/slugify";

const organizationSchema = z.object({
  name: z.string().min(1, "Le nom est requis").max(100),
  slug: z.string().optional(),
  description: z.string().optional().nullable(),
  logo: z
    .union([z.string().url({ message: "URL invalide" }), z.literal("")])
    .optional()
    .nullable(),
});

type OrganizationFormData = z.infer<typeof organizationSchema>;

// Server action
async function createOrganization(data: OrganizationFormData, userId: string) {
  "use server";

  let slug = data.slug?.trim();
  if (!slug) {
    slug = slugify(data.name);
  } else {
    slug = slugify(slug);
  }

  const existing = await prisma.organization.findUnique({ where: { slug } });
  if (existing) {
    return { error: "Ce slug est déjà utilisé." };
  }

  try {
    await prisma.$transaction(async (tx) => {
      const org = await tx.organization.create({
        data: {
          name: data.name,
          slug,
          description: data.description || null,
          logo: data.logo || null,
          createdBy: { connect: { id: userId } },
        },
      });
      await tx.organizationMember.create({
        data: {
          userId,
          organizationId: org.id,
          role: "OWNER",
        },
      });
    });
    revalidatePath("/user/dashboard/organizations");
    redirect("/user/dashboard/organizations");
  } catch (error) {
    console.error(error);
    return { error: "Une erreur est survenue." };
  }
}

// Composant client
function NewOrgForm({ userId }: { userId: string }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<OrganizationFormData>({
    resolver: zodResolver(organizationSchema),
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      logo: "",
    },
  });

  const onSubmit = async (data: OrganizationFormData) => {
    const result = await createOrganization(data, userId);
    if (result?.error) {
      setError("root", { message: result.error });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {errors.root && (
        <div className="p-3 bg-red-100 text-red-700 rounded">
          {errors.root.message}
        </div>
      )}

      <div>
        <label htmlFor="name" className="block font-medium">
          Nom * <span className="text-red-500">obligatoire</span>
        </label>
        <input
          id="name"
          {...register("name")}
          className="mt-1 w-full border rounded px-3 py-2"
          placeholder="Ex: Acme Inc."
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="slug" className="block font-medium">
          Slug (identifiant unique)
        </label>
        <input
          id="slug"
          {...register("slug")}
          className="mt-1 w-full border rounded px-3 py-2"
          placeholder="acme-inc (laissez vide pour auto-génération)"
        />
        <p className="text-sm text-gray-500">
          Utilisé dans l’URL. Lettres, chiffres et tirets uniquement.
        </p>
        {errors.slug && (
          <p className="text-red-500 text-sm mt-1">{errors.slug.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block font-medium">
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          {...register("description")}
          className="mt-1 w-full border rounded px-3 py-2"
          placeholder="Décrivez brièvement votre organisation..."
        />
      </div>

      <div>
        <label htmlFor="logo" className="block font-medium">
          Logo (URL)
        </label>
        <input
          id="logo"
          {...register("logo")}
          className="mt-1 w-full border rounded px-3 py-2"
          placeholder="https://exemple.com/logo.png"
        />
        {errors.logo && (
          <p className="text-red-500 text-sm mt-1">{errors.logo.message}</p>
        )}
      </div>

      <div className="flex gap-4 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? "Création..." : "Créer l’organisation"}
        </button>
        <Link
          href="/user/dashboard/organizations"
          className="px-4 py-2 border rounded hover:bg-gray-50"
        >
          Annuler
        </Link>
      </div>
    </form>
  );
}

// Page principale
export default async function NewOrganizationPage() {
  const user = await getConnectedUser();
  if (!user) redirect("/auth/signin");

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">
        Créer une nouvelle organisation
      </h1>
      <NewOrgForm userId={user.id} />
    </div>
  );
}

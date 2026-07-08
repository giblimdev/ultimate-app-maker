"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreatePersonaSchema } from "@/lib/validation/persona";
import { PersonaFormValues } from "@/features/persona/persona.types";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";

interface Props {
  defaultValues?: Partial<PersonaFormValues>;
  onSubmit: (data: PersonaFormValues) => Promise<void>;
  loading?: boolean;
}

export default function PersonaForm({
  defaultValues,
  onSubmit,
  loading = false,
}: Props) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PersonaFormValues>({
    resolver: zodResolver(CreatePersonaSchema),
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      isActive: true,
      ...defaultValues,
    },
  });

  const name = watch("name");

  // Auto-génération du slug à partir du nom
  useEffect(() => {
    if (name && !defaultValues?.slug) {
      const slug = name
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");
      setValue("slug", slug);
    }
  }, [name, setValue, defaultValues?.slug]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          Nom *
        </label>
        <Input id="name" {...register("name")} />
        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="slug" className="block text-sm font-medium">
          Slug *
        </label>
        <Input id="slug" {...register("slug")} />
        {errors.slug && (
          <p className="text-sm text-red-500">{errors.slug.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium">
          Description
        </label>
        <Textarea id="description" {...register("description")} />
      </div>

      <div className="flex items-center gap-2">
        <Switch id="isActive" {...register("isActive")} />
        <label htmlFor="isActive" className="text-sm font-medium">
          Actif
        </label>
      </div>

      <Button type="submit" disabled={loading}>
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Enregistrer
      </Button>
    </form>
  );
}

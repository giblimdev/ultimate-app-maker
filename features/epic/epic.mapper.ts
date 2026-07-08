// features/epic/epic.mapper.ts

import type { Epic as PrismaEpic } from "@/lib/generated/prisma/client";
import type { Epic, EpicFormValues, EpicStatus } from "./epic.types";
import { slugify } from "@/lib/utils/slugify";

export const epicMapper = {
  toDto(prismaEpic: PrismaEpic): Epic {
    return {
      id: prismaEpic.id,
      name: prismaEpic.name,
      displayOrder: prismaEpic.displayOrder,
      description: prismaEpic.description ?? undefined,
      slug: prismaEpic.slug,
      status: prismaEpic.status as EpicStatus,
      projectId: prismaEpic.projectId,
      creatorId: prismaEpic.creatorId,
      isActive: prismaEpic.isActive,
      createdAt: prismaEpic.createdAt,
      updatedAt: prismaEpic.updatedAt,
    };
  },

  toForm(epic: Epic): EpicFormValues {
    return {
      name: epic.name,
      description: epic.description,
      slug: epic.slug,
      status: epic.status,
      isActive: epic.isActive,
    };
  },

  fromForm(values: EpicFormValues, projectId: string, creatorId: string) {
    const slug = values.slug || slugify(values.name);
    return {
      name: values.name,
      slug,
      description: values.description,
      status: values.status,
      isActive: values.isActive,
      projectId,
      creatorId,
    };
  },
};

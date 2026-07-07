/*
  Warnings:

  - You are about to drop the column `DisplayOrder` on the `Artefact` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `Epic` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `Feature` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `File` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `Persona` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `Project` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `Schema` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `SchemaField` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `SchemaModel` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `Sprint` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `Task` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `UserStory` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `galleries` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `gallery_items` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `teams` table. All the data in the column will be lost.
  - You are about to drop the column `DisplayOrder` on the `workspaces` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[slug]` on the table `teams` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `fileStatu` to the `File` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "FileStatus" AS ENUM ('DRAFT', 'TODO', 'REVIEW', 'APPROVED', 'PUBLISHED', 'ARCHIVED');

-- AlterTable
ALTER TABLE "Artefact" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Epic" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Feature" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "File" DROP COLUMN "status",
ADD COLUMN     "fileStatu" "FileStatus" NOT NULL;

-- AlterTable
ALTER TABLE "Persona" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Project" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Schema" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "SchemaField" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "SchemaModel" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Sprint" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Task" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "UserStory" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "galleries" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "gallery_items" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "teams" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "workspaces" DROP COLUMN "DisplayOrder",
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE UNIQUE INDEX "teams_slug_key" ON "teams"("slug");

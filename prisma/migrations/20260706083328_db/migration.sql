/*
  Warnings:

  - You are about to drop the column `export` on the `Artefact` table. All the data in the column will be lost.
  - You are about to drop the column `import` on the `Artefact` table. All the data in the column will be lost.
  - You are about to drop the column `note` on the `Artefact` table. All the data in the column will be lost.
  - You are about to drop the column `useBy` on the `Artefact` table. All the data in the column will be lost.
  - You are about to drop the `Features` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_ArtefactToSprint` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_SchemaFieldToschemaModel` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_SprintToTeam` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_SprintToUserStory` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_TaskToTeamMember` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `schemaModel` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `userProfile` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[projectId,slug]` on the table `Artefact` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[artefactId,slug]` on the table `File` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[projectId,slug]` on the table `Persona` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[projectId,slug]` on the table `Schema` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[schemaModelId,slug]` on the table `SchemaField` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[projectId,slug]` on the table `Sprint` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `Artefact` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `File` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Persona` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Schema` table without a default value. This is not possible if the table is not empty.
  - Added the required column `schemaModelId` to the `SchemaField` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `SchemaField` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Sprint` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
ALTER TYPE "TeamRole" ADD VALUE 'VIEWER';

-- DropForeignKey
ALTER TABLE "Features" DROP CONSTRAINT "Features_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "Features" DROP CONSTRAINT "Features_projectId_fkey";

-- DropForeignKey
ALTER TABLE "_ArtefactToSprint" DROP CONSTRAINT "_ArtefactToSprint_A_fkey";

-- DropForeignKey
ALTER TABLE "_ArtefactToSprint" DROP CONSTRAINT "_ArtefactToSprint_B_fkey";

-- DropForeignKey
ALTER TABLE "_SchemaFieldToschemaModel" DROP CONSTRAINT "_SchemaFieldToschemaModel_A_fkey";

-- DropForeignKey
ALTER TABLE "_SchemaFieldToschemaModel" DROP CONSTRAINT "_SchemaFieldToschemaModel_B_fkey";

-- DropForeignKey
ALTER TABLE "_SprintToTeam" DROP CONSTRAINT "_SprintToTeam_A_fkey";

-- DropForeignKey
ALTER TABLE "_SprintToTeam" DROP CONSTRAINT "_SprintToTeam_B_fkey";

-- DropForeignKey
ALTER TABLE "_SprintToUserStory" DROP CONSTRAINT "_SprintToUserStory_A_fkey";

-- DropForeignKey
ALTER TABLE "_SprintToUserStory" DROP CONSTRAINT "_SprintToUserStory_B_fkey";

-- DropForeignKey
ALTER TABLE "_TaskToTeamMember" DROP CONSTRAINT "_TaskToTeamMember_A_fkey";

-- DropForeignKey
ALTER TABLE "_TaskToTeamMember" DROP CONSTRAINT "_TaskToTeamMember_B_fkey";

-- DropForeignKey
ALTER TABLE "schemaModel" DROP CONSTRAINT "schemaModel_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "schemaModel" DROP CONSTRAINT "schemaModel_schemaId_fkey";

-- DropForeignKey
ALTER TABLE "userProfile" DROP CONSTRAINT "userProfile_userId_fkey";

-- DropIndex
DROP INDEX "Artefact_slug_key";

-- DropIndex
DROP INDEX "Epic_slug_key";

-- DropIndex
DROP INDEX "File_slug_key";

-- DropIndex
DROP INDEX "Persona_slug_key";

-- DropIndex
DROP INDEX "Project_slug_key";

-- DropIndex
DROP INDEX "Schema_slug_key";

-- DropIndex
DROP INDEX "SchemaField_slug_key";

-- DropIndex
DROP INDEX "Sprint_slug_key";

-- DropIndex
DROP INDEX "Task_slug_key";

-- DropIndex
DROP INDEX "UserStory_slug_key";

-- DropIndex
DROP INDEX "teams_slug_key";

-- DropIndex
DROP INDEX "workspaces_userId_key";

-- AlterTable
ALTER TABLE "Artefact" DROP COLUMN "export",
DROP COLUMN "import",
DROP COLUMN "note",
DROP COLUMN "useBy",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "usedBy" TEXT[];

-- AlterTable
ALTER TABLE "File" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Persona" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Schema" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "SchemaField" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "schemaModelId" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Sprint" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "teamId" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- DropTable
DROP TABLE "Features";

-- DropTable
DROP TABLE "_ArtefactToSprint";

-- DropTable
DROP TABLE "_SchemaFieldToschemaModel";

-- DropTable
DROP TABLE "_SprintToTeam";

-- DropTable
DROP TABLE "_SprintToUserStory";

-- DropTable
DROP TABLE "_TaskToTeamMember";

-- DropTable
DROP TABLE "schemaModel";

-- DropTable
DROP TABLE "userProfile";

-- DropEnum
DROP TYPE "MemberRole";

-- CreateTable
CREATE TABLE "user_profiles" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "bio" TEXT,
    "location" TEXT,
    "website" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SchemaModel" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "slug" TEXT NOT NULL,
    "branch" TEXT,
    "relations" TEXT[],
    "index" TEXT[],
    "schemaId" TEXT NOT NULL,
    "creatorId" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SchemaModel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "task_assignments" (
    "id" TEXT NOT NULL,
    "taskId" TEXT NOT NULL,
    "teamMemberId" TEXT NOT NULL,
    "assignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "task_assignments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Feature" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "slug" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "creatorId" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Feature_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sprint_user_stories" (
    "id" TEXT NOT NULL,
    "sprintId" TEXT NOT NULL,
    "userStoryId" TEXT NOT NULL,
    "addedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sprint_user_stories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sprint_artefacts" (
    "id" TEXT NOT NULL,
    "sprintId" TEXT NOT NULL,
    "artefactId" TEXT NOT NULL,
    "addedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sprint_artefacts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sprint_teams" (
    "id" TEXT NOT NULL,
    "sprintId" TEXT NOT NULL,
    "teamId" TEXT NOT NULL,
    "addedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sprint_teams_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_profiles_userId_key" ON "user_profiles"("userId");

-- CreateIndex
CREATE INDEX "SchemaModel_schemaId_idx" ON "SchemaModel"("schemaId");

-- CreateIndex
CREATE UNIQUE INDEX "SchemaModel_schemaId_slug_key" ON "SchemaModel"("schemaId", "slug");

-- CreateIndex
CREATE INDEX "task_assignments_taskId_idx" ON "task_assignments"("taskId");

-- CreateIndex
CREATE INDEX "task_assignments_teamMemberId_idx" ON "task_assignments"("teamMemberId");

-- CreateIndex
CREATE UNIQUE INDEX "task_assignments_taskId_teamMemberId_key" ON "task_assignments"("taskId", "teamMemberId");

-- CreateIndex
CREATE INDEX "Feature_projectId_idx" ON "Feature"("projectId");

-- CreateIndex
CREATE UNIQUE INDEX "Feature_projectId_slug_key" ON "Feature"("projectId", "slug");

-- CreateIndex
CREATE INDEX "sprint_user_stories_sprintId_idx" ON "sprint_user_stories"("sprintId");

-- CreateIndex
CREATE INDEX "sprint_user_stories_userStoryId_idx" ON "sprint_user_stories"("userStoryId");

-- CreateIndex
CREATE UNIQUE INDEX "sprint_user_stories_sprintId_userStoryId_key" ON "sprint_user_stories"("sprintId", "userStoryId");

-- CreateIndex
CREATE INDEX "sprint_artefacts_sprintId_idx" ON "sprint_artefacts"("sprintId");

-- CreateIndex
CREATE INDEX "sprint_artefacts_artefactId_idx" ON "sprint_artefacts"("artefactId");

-- CreateIndex
CREATE UNIQUE INDEX "sprint_artefacts_sprintId_artefactId_key" ON "sprint_artefacts"("sprintId", "artefactId");

-- CreateIndex
CREATE INDEX "sprint_teams_sprintId_idx" ON "sprint_teams"("sprintId");

-- CreateIndex
CREATE INDEX "sprint_teams_teamId_idx" ON "sprint_teams"("teamId");

-- CreateIndex
CREATE UNIQUE INDEX "sprint_teams_sprintId_teamId_key" ON "sprint_teams"("sprintId", "teamId");

-- CreateIndex
CREATE INDEX "Artefact_projectId_idx" ON "Artefact"("projectId");

-- CreateIndex
CREATE INDEX "Artefact_type_idx" ON "Artefact"("type");

-- CreateIndex
CREATE UNIQUE INDEX "Artefact_projectId_slug_key" ON "Artefact"("projectId", "slug");

-- CreateIndex
CREATE INDEX "Epic_status_idx" ON "Epic"("status");

-- CreateIndex
CREATE INDEX "File_artefactId_idx" ON "File"("artefactId");

-- CreateIndex
CREATE UNIQUE INDEX "File_artefactId_slug_key" ON "File"("artefactId", "slug");

-- CreateIndex
CREATE INDEX "Persona_projectId_idx" ON "Persona"("projectId");

-- CreateIndex
CREATE UNIQUE INDEX "Persona_projectId_slug_key" ON "Persona"("projectId", "slug");

-- CreateIndex
CREATE INDEX "Project_status_idx" ON "Project"("status");

-- CreateIndex
CREATE INDEX "Schema_projectId_idx" ON "Schema"("projectId");

-- CreateIndex
CREATE UNIQUE INDEX "Schema_projectId_slug_key" ON "Schema"("projectId", "slug");

-- CreateIndex
CREATE INDEX "SchemaField_schemaModelId_idx" ON "SchemaField"("schemaModelId");

-- CreateIndex
CREATE UNIQUE INDEX "SchemaField_schemaModelId_slug_key" ON "SchemaField"("schemaModelId", "slug");

-- CreateIndex
CREATE INDEX "Sprint_projectId_idx" ON "Sprint"("projectId");

-- CreateIndex
CREATE UNIQUE INDEX "Sprint_projectId_slug_key" ON "Sprint"("projectId", "slug");

-- CreateIndex
CREATE INDEX "Task_status_idx" ON "Task"("status");

-- CreateIndex
CREATE INDEX "Task_priority_idx" ON "Task"("priority");

-- CreateIndex
CREATE INDEX "team_members_userId_idx" ON "team_members"("userId");

-- AddForeignKey
ALTER TABLE "user_profiles" ADD CONSTRAINT "user_profiles_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SchemaModel" ADD CONSTRAINT "SchemaModel_schemaId_fkey" FOREIGN KEY ("schemaId") REFERENCES "Schema"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SchemaModel" ADD CONSTRAINT "SchemaModel_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SchemaField" ADD CONSTRAINT "SchemaField_schemaModelId_fkey" FOREIGN KEY ("schemaModelId") REFERENCES "SchemaModel"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_assignments" ADD CONSTRAINT "task_assignments_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_assignments" ADD CONSTRAINT "task_assignments_teamMemberId_fkey" FOREIGN KEY ("teamMemberId") REFERENCES "team_members"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Feature" ADD CONSTRAINT "Feature_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Feature" ADD CONSTRAINT "Feature_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sprint" ADD CONSTRAINT "Sprint_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "teams"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sprint_user_stories" ADD CONSTRAINT "sprint_user_stories_sprintId_fkey" FOREIGN KEY ("sprintId") REFERENCES "Sprint"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sprint_user_stories" ADD CONSTRAINT "sprint_user_stories_userStoryId_fkey" FOREIGN KEY ("userStoryId") REFERENCES "UserStory"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sprint_artefacts" ADD CONSTRAINT "sprint_artefacts_sprintId_fkey" FOREIGN KEY ("sprintId") REFERENCES "Sprint"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sprint_artefacts" ADD CONSTRAINT "sprint_artefacts_artefactId_fkey" FOREIGN KEY ("artefactId") REFERENCES "Artefact"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sprint_teams" ADD CONSTRAINT "sprint_teams_sprintId_fkey" FOREIGN KEY ("sprintId") REFERENCES "Sprint"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sprint_teams" ADD CONSTRAINT "sprint_teams_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "teams"("id") ON DELETE CASCADE ON UPDATE CASCADE;

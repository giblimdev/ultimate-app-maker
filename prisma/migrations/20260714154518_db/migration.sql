/*
  Warnings:

  - You are about to drop the `Artefact` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Epic` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Feature` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `File` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Persona` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Schema` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SchemaField` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SchemaModel` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Sprint` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Task` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `UserStory` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `epic_user_stories` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `sprint_artefacts` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `sprint_teams` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `sprint_user_stories` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `task_assignments` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `team_members` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `teams` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `workspaces` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "ItemType" AS ENUM ('TYPE', 'EPIC', 'USERSTORY', 'TASK');

-- DropForeignKey
ALTER TABLE "Artefact" DROP CONSTRAINT "Artefact_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "Artefact" DROP CONSTRAINT "Artefact_projectId_fkey";

-- DropForeignKey
ALTER TABLE "Epic" DROP CONSTRAINT "Epic_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "Epic" DROP CONSTRAINT "Epic_projectId_fkey";

-- DropForeignKey
ALTER TABLE "Feature" DROP CONSTRAINT "Feature_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "Feature" DROP CONSTRAINT "Feature_parentId_fkey";

-- DropForeignKey
ALTER TABLE "Feature" DROP CONSTRAINT "Feature_projectId_fkey";

-- DropForeignKey
ALTER TABLE "File" DROP CONSTRAINT "File_artefactId_fkey";

-- DropForeignKey
ALTER TABLE "File" DROP CONSTRAINT "File_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "Persona" DROP CONSTRAINT "Persona_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "Persona" DROP CONSTRAINT "Persona_projectId_fkey";

-- DropForeignKey
ALTER TABLE "Project" DROP CONSTRAINT "Project_teamId_fkey";

-- DropForeignKey
ALTER TABLE "Schema" DROP CONSTRAINT "Schema_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "Schema" DROP CONSTRAINT "Schema_projectId_fkey";

-- DropForeignKey
ALTER TABLE "SchemaField" DROP CONSTRAINT "SchemaField_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "SchemaField" DROP CONSTRAINT "SchemaField_schemaModelId_fkey";

-- DropForeignKey
ALTER TABLE "SchemaModel" DROP CONSTRAINT "SchemaModel_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "SchemaModel" DROP CONSTRAINT "SchemaModel_schemaId_fkey";

-- DropForeignKey
ALTER TABLE "Sprint" DROP CONSTRAINT "Sprint_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "Sprint" DROP CONSTRAINT "Sprint_projectId_fkey";

-- DropForeignKey
ALTER TABLE "Task" DROP CONSTRAINT "Task_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "Task" DROP CONSTRAINT "Task_userStoryId_fkey";

-- DropForeignKey
ALTER TABLE "UserStory" DROP CONSTRAINT "UserStory_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "UserStory" DROP CONSTRAINT "UserStory_projectId_fkey";

-- DropForeignKey
ALTER TABLE "epic_user_stories" DROP CONSTRAINT "epic_user_stories_epicId_fkey";

-- DropForeignKey
ALTER TABLE "epic_user_stories" DROP CONSTRAINT "epic_user_stories_userStoryId_fkey";

-- DropForeignKey
ALTER TABLE "sprint_artefacts" DROP CONSTRAINT "sprint_artefacts_artefactId_fkey";

-- DropForeignKey
ALTER TABLE "sprint_artefacts" DROP CONSTRAINT "sprint_artefacts_sprintId_fkey";

-- DropForeignKey
ALTER TABLE "sprint_teams" DROP CONSTRAINT "sprint_teams_sprintId_fkey";

-- DropForeignKey
ALTER TABLE "sprint_teams" DROP CONSTRAINT "sprint_teams_teamId_fkey";

-- DropForeignKey
ALTER TABLE "sprint_user_stories" DROP CONSTRAINT "sprint_user_stories_sprintId_fkey";

-- DropForeignKey
ALTER TABLE "sprint_user_stories" DROP CONSTRAINT "sprint_user_stories_userStoryId_fkey";

-- DropForeignKey
ALTER TABLE "task_assignments" DROP CONSTRAINT "task_assignments_taskId_fkey";

-- DropForeignKey
ALTER TABLE "task_assignments" DROP CONSTRAINT "task_assignments_teamMemberId_fkey";

-- DropForeignKey
ALTER TABLE "team_members" DROP CONSTRAINT "team_members_teamId_fkey";

-- DropForeignKey
ALTER TABLE "team_members" DROP CONSTRAINT "team_members_userId_fkey";

-- DropForeignKey
ALTER TABLE "teams" DROP CONSTRAINT "teams_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "teams" DROP CONSTRAINT "teams_parentId_fkey";

-- DropForeignKey
ALTER TABLE "teams" DROP CONSTRAINT "teams_workspaceId_fkey";

-- DropForeignKey
ALTER TABLE "workspaces" DROP CONSTRAINT "workspaces_userId_fkey";

-- DropIndex
DROP INDEX "Project_status_idx";

-- DropIndex
DROP INDEX "Project_teamId_idx";

-- DropIndex
DROP INDEX "Project_teamId_slug_key";

-- DropTable
DROP TABLE "Artefact";

-- DropTable
DROP TABLE "Epic";

-- DropTable
DROP TABLE "Feature";

-- DropTable
DROP TABLE "File";

-- DropTable
DROP TABLE "Persona";

-- DropTable
DROP TABLE "Schema";

-- DropTable
DROP TABLE "SchemaField";

-- DropTable
DROP TABLE "SchemaModel";

-- DropTable
DROP TABLE "Sprint";

-- DropTable
DROP TABLE "Task";

-- DropTable
DROP TABLE "UserStory";

-- DropTable
DROP TABLE "epic_user_stories";

-- DropTable
DROP TABLE "sprint_artefacts";

-- DropTable
DROP TABLE "sprint_teams";

-- DropTable
DROP TABLE "sprint_user_stories";

-- DropTable
DROP TABLE "task_assignments";

-- DropTable
DROP TABLE "team_members";

-- DropTable
DROP TABLE "teams";

-- DropTable
DROP TABLE "workspaces";

-- DropEnum
DROP TYPE "FileStatus";

-- CreateTable
CREATE TABLE "Team" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "workspaceId" TEXT,
    "creatorId" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Team_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ItemScrum" (
    "id" TEXT NOT NULL,
    "type" "ItemType" NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "presona" TEXT[],
    "description" TEXT,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT,
    "priority" "Priority",
    "parentId" TEXT,
    "projectId" TEXT NOT NULL,
    "creatorId" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ItemScrum_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Team_slug_key" ON "Team"("slug");

-- CreateIndex
CREATE INDEX "ItemScrum_projectId_idx" ON "ItemScrum"("projectId");

-- CreateIndex
CREATE INDEX "ItemScrum_parentId_idx" ON "ItemScrum"("parentId");

-- CreateIndex
CREATE UNIQUE INDEX "ItemScrum_projectId_slug_key" ON "ItemScrum"("projectId", "slug");

-- AddForeignKey
ALTER TABLE "Team" ADD CONSTRAINT "Team_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Project" ADD CONSTRAINT "Project_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemScrum" ADD CONSTRAINT "ItemScrum_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "ItemScrum"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemScrum" ADD CONSTRAINT "ItemScrum_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemScrum" ADD CONSTRAINT "ItemScrum_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

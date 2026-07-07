/*
  Warnings:

  - You are about to drop the column `url` on the `File` table. All the data in the column will be lost.
  - You are about to drop the column `teamId` on the `Sprint` table. All the data in the column will be lost.
  - You are about to drop the column `order` on the `teams` table. All the data in the column will be lost.
  - You are about to drop the `_EpicToUserStory` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `category` to the `Feature` table without a default value. This is not possible if the table is not empty.
  - Added the required column `path` to the `File` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `File` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "GalleryVisibility" AS ENUM ('PUBLIC', 'PRIVATE', 'UNLISTED');

-- DropForeignKey
ALTER TABLE "Sprint" DROP CONSTRAINT "Sprint_teamId_fkey";

-- DropForeignKey
ALTER TABLE "_EpicToUserStory" DROP CONSTRAINT "_EpicToUserStory_A_fkey";

-- DropForeignKey
ALTER TABLE "_EpicToUserStory" DROP CONSTRAINT "_EpicToUserStory_B_fkey";

-- AlterTable
ALTER TABLE "Artefact" ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Epic" ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Feature" ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "category" TEXT NOT NULL,
ADD COLUMN     "parentId" TEXT;

-- AlterTable
ALTER TABLE "File" DROP COLUMN "url",
ADD COLUMN     "path" TEXT NOT NULL,
ADD COLUMN     "status" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Persona" ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Schema" ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "SchemaField" ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "SchemaModel" ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Sprint" DROP COLUMN "teamId",
ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Task" ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "UserStory" ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "team_members" ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "teams" DROP COLUMN "order",
ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "workspaces" ADD COLUMN     "DisplayOrder" INTEGER NOT NULL DEFAULT 0;

-- DropTable
DROP TABLE "_EpicToUserStory";

-- CreateTable
CREATE TABLE "galleries" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "slug" TEXT NOT NULL,
    "coverImage" TEXT,
    "visibility" "GalleryVisibility" NOT NULL DEFAULT 'PRIVATE',
    "DisplayOrder" INTEGER NOT NULL DEFAULT 0,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "galleries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gallery_items" (
    "id" TEXT NOT NULL,
    "title" TEXT,
    "description" TEXT,
    "DisplayOrder" INTEGER NOT NULL DEFAULT 0,
    "url" TEXT NOT NULL,
    "thumbnail" TEXT,
    "alt" TEXT,
    "width" INTEGER,
    "height" INTEGER,
    "size" INTEGER,
    "mimeType" TEXT,
    "extension" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "galleryId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "gallery_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "epic_user_stories" (
    "id" TEXT NOT NULL,
    "epicId" TEXT NOT NULL,
    "userStoryId" TEXT NOT NULL,
    "addedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "epic_user_stories_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "galleries_userId_idx" ON "galleries"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "galleries_userId_slug_key" ON "galleries"("userId", "slug");

-- CreateIndex
CREATE INDEX "gallery_items_galleryId_idx" ON "gallery_items"("galleryId");

-- CreateIndex
CREATE UNIQUE INDEX "epic_user_stories_epicId_userStoryId_key" ON "epic_user_stories"("epicId", "userStoryId");

-- AddForeignKey
ALTER TABLE "galleries" ADD CONSTRAINT "galleries_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gallery_items" ADD CONSTRAINT "gallery_items_galleryId_fkey" FOREIGN KEY ("galleryId") REFERENCES "galleries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "epic_user_stories" ADD CONSTRAINT "epic_user_stories_epicId_fkey" FOREIGN KEY ("epicId") REFERENCES "Epic"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "epic_user_stories" ADD CONSTRAINT "epic_user_stories_userStoryId_fkey" FOREIGN KEY ("userStoryId") REFERENCES "UserStory"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Feature" ADD CONSTRAINT "Feature_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "Feature"("id") ON DELETE SET NULL ON UPDATE CASCADE;

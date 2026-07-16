-- CreateEnum
CREATE TYPE "FileType" AS ENUM ('FILE', 'FOLDER');

-- CreateEnum
CREATE TYPE "FileCategory" AS ENUM ('PAGE', 'COMPONENT', 'ACTION', 'HOOK', 'STORE', 'UTIL', 'SERVICE', 'STYLE', 'CONFIG', 'OTHER');

-- CreateTable
CREATE TABLE "ProjectItemStack" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "cmd" TEXT,
    "userCase" TEXT,
    "projectId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProjectItemStack_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProjectItemFile" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "FileType" NOT NULL,
    "categoryFile" "FileCategory",
    "fileType" TEXT,
    "package" TEXT,
    "path" TEXT NOT NULL,
    "description" TEXT,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "role" TEXT,
    "functioning" TEXT,
    "imports" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "exports" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "props" JSONB,
    "usedBy" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "notes" TEXT,
    "parentId" TEXT,
    "stackId" TEXT,
    "itemScrumId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProjectItemFile_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ProjectItemStack_projectId_idx" ON "ProjectItemStack"("projectId");

-- CreateIndex
CREATE INDEX "ProjectItemFile_stackId_idx" ON "ProjectItemFile"("stackId");

-- CreateIndex
CREATE INDEX "ProjectItemFile_itemScrumId_idx" ON "ProjectItemFile"("itemScrumId");

-- CreateIndex
CREATE INDEX "ProjectItemFile_parentId_idx" ON "ProjectItemFile"("parentId");

-- AddForeignKey
ALTER TABLE "ProjectItemStack" ADD CONSTRAINT "ProjectItemStack_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectItemFile" ADD CONSTRAINT "ProjectItemFile_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "ProjectItemFile"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectItemFile" ADD CONSTRAINT "ProjectItemFile_stackId_fkey" FOREIGN KEY ("stackId") REFERENCES "ProjectItemStack"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectItemFile" ADD CONSTRAINT "ProjectItemFile_itemScrumId_fkey" FOREIGN KEY ("itemScrumId") REFERENCES "ItemScrum"("id") ON DELETE SET NULL ON UPDATE CASCADE;

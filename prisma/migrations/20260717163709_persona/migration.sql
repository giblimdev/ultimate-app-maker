/*
  Warnings:

  - You are about to drop the column `script` on the `ProjectItemFile` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "ProjectItemFile" DROP COLUMN "script",
ALTER COLUMN "isActive" DROP NOT NULL,
ALTER COLUMN "isActive" DROP DEFAULT,
ALTER COLUMN "isActive" SET DATA TYPE TEXT;

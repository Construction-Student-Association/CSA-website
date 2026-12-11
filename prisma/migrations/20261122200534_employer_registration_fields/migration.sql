/*
  Warnings:

  - You are about to drop the column `fullName` on the `EmployerProfile` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `EmployerProfile` table. All the data in the column will be lost.
  - Added the required column `representative1` to the `EmployerProfile` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "EmployerProfile" DROP COLUMN "fullName",
DROP COLUMN "title",
ADD COLUMN     "contactEmail" TEXT,
ADD COLUMN     "representative1" TEXT NOT NULL,
ADD COLUMN     "representative2" TEXT,
ADD COLUMN     "seekingFor" TEXT[],
ADD COLUMN     "seekingMajors" TEXT[];

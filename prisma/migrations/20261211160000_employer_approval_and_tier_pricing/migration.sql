-- CreateEnum
CREATE TYPE "EmployerApprovalStatus" AS ENUM ('PENDING', 'APPROVED');

-- AlterTable
ALTER TABLE "Company" ADD COLUMN "approvalStatus" "EmployerApprovalStatus" NOT NULL DEFAULT 'PENDING';

UPDATE "Company" SET "approvalStatus" = 'APPROVED' WHERE EXISTS (
  SELECT 1 FROM "EmployerProfile" ep WHERE ep."companyId" = "Company".id
);

-- AlterTable
ALTER TABLE "Event" ADD COLUMN "silverPriceCents" INTEGER NOT NULL DEFAULT 50000;
ALTER TABLE "Event" ADD COLUMN "goldPriceCents" INTEGER NOT NULL DEFAULT 100000;
ALTER TABLE "Event" ADD COLUMN "platinumPriceCents" INTEGER NOT NULL DEFAULT 200000;
ALTER TABLE "Event" ADD COLUMN "silverTables" INTEGER NOT NULL DEFAULT 1;
ALTER TABLE "Event" ADD COLUMN "goldTables" INTEGER NOT NULL DEFAULT 1;
ALTER TABLE "Event" ADD COLUMN "platinumTables" INTEGER NOT NULL DEFAULT 2;
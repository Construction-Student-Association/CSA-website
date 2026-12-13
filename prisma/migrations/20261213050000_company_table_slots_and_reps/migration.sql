-- AlterTable
ALTER TABLE "CompanyTimeSlot" ADD COLUMN "tableNumber" INTEGER NOT NULL DEFAULT 1;

-- DropIndex
DROP INDEX IF EXISTS "CompanyTimeSlot_eventId_companyId_startsAt_key";

-- CreateIndex
CREATE UNIQUE INDEX "CompanyTimeSlot_eventId_companyId_tableNumber_startsAt_key" ON "CompanyTimeSlot"("eventId", "companyId", "tableNumber", "startsAt");

-- AlterTable
ALTER TABLE "EmployerProfile" ADD COLUMN "representative3" TEXT;
ALTER TABLE "EmployerProfile" ADD COLUMN "representative4" TEXT;
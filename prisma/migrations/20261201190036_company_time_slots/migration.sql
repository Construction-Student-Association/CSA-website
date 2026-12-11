/*
  Warnings:

  - You are about to drop the column `preferredCompanyId` on the `StudentRegistration` table. All the data in the column will be lost.
  - You are about to drop the `TimeSlot` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_StudentRegistrationToTimeSlot` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "StudentRegistration" DROP CONSTRAINT "StudentRegistration_preferredCompanyId_fkey";

-- DropForeignKey
ALTER TABLE "TimeSlot" DROP CONSTRAINT "TimeSlot_eventId_fkey";

-- DropForeignKey
ALTER TABLE "_StudentRegistrationToTimeSlot" DROP CONSTRAINT "_StudentRegistrationToTimeSlot_A_fkey";

-- DropForeignKey
ALTER TABLE "_StudentRegistrationToTimeSlot" DROP CONSTRAINT "_StudentRegistrationToTimeSlot_B_fkey";

-- AlterTable
ALTER TABLE "StudentRegistration" DROP COLUMN "preferredCompanyId";

-- DropTable
DROP TABLE "TimeSlot";

-- DropTable
DROP TABLE "_StudentRegistrationToTimeSlot";

-- CreateTable
CREATE TABLE "CompanyTimeSlot" (
    "id" TEXT NOT NULL,
    "eventId" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "endsAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CompanyTimeSlot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StudentSlotBooking" (
    "id" TEXT NOT NULL,
    "registrationId" TEXT NOT NULL,
    "slotId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StudentSlotBooking_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "CompanyTimeSlot_eventId_companyId_idx" ON "CompanyTimeSlot"("eventId", "companyId");

-- CreateIndex
CREATE UNIQUE INDEX "CompanyTimeSlot_eventId_companyId_startsAt_key" ON "CompanyTimeSlot"("eventId", "companyId", "startsAt");

-- CreateIndex
CREATE UNIQUE INDEX "StudentSlotBooking_slotId_key" ON "StudentSlotBooking"("slotId");

-- CreateIndex
CREATE INDEX "StudentSlotBooking_registrationId_idx" ON "StudentSlotBooking"("registrationId");

-- AddForeignKey
ALTER TABLE "CompanyTimeSlot" ADD CONSTRAINT "CompanyTimeSlot_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CompanyTimeSlot" ADD CONSTRAINT "CompanyTimeSlot_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StudentSlotBooking" ADD CONSTRAINT "StudentSlotBooking_registrationId_fkey" FOREIGN KEY ("registrationId") REFERENCES "StudentRegistration"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StudentSlotBooking" ADD CONSTRAINT "StudentSlotBooking_slotId_fkey" FOREIGN KEY ("slotId") REFERENCES "CompanyTimeSlot"("id") ON DELETE CASCADE ON UPDATE CASCADE;

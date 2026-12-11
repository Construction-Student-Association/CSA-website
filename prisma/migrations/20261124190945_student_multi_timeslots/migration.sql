/*
  Warnings:

  - You are about to drop the column `consentAt` on the `StudentRegistration` table. All the data in the column will be lost.
  - You are about to drop the column `timeSlotId` on the `StudentRegistration` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "StudentRegistration" DROP CONSTRAINT "StudentRegistration_timeSlotId_fkey";

-- AlterTable
ALTER TABLE "StudentRegistration" DROP COLUMN "consentAt",
DROP COLUMN "timeSlotId";

-- CreateTable
CREATE TABLE "_StudentRegistrationToTimeSlot" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_StudentRegistrationToTimeSlot_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_StudentRegistrationToTimeSlot_B_index" ON "_StudentRegistrationToTimeSlot"("B");

-- AddForeignKey
ALTER TABLE "_StudentRegistrationToTimeSlot" ADD CONSTRAINT "_StudentRegistrationToTimeSlot_A_fkey" FOREIGN KEY ("A") REFERENCES "StudentRegistration"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_StudentRegistrationToTimeSlot" ADD CONSTRAINT "_StudentRegistrationToTimeSlot_B_fkey" FOREIGN KEY ("B") REFERENCES "TimeSlot"("id") ON DELETE CASCADE ON UPDATE CASCADE;

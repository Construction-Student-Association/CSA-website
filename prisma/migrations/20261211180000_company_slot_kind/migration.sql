-- CreateEnum
CREATE TYPE "CompanySlotKind" AS ENUM ('BOOKABLE', 'BREAK');

-- AlterTable
ALTER TABLE "CompanyTimeSlot" ADD COLUMN "slotKind" "CompanySlotKind" NOT NULL DEFAULT 'BOOKABLE';
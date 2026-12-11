-- CreateEnum
CREATE TYPE "StudentRegistrationMode" AS ENUM ('AUTO', 'FORCE_OPEN', 'FORCE_CLOSED');

-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "studentRegistrationOpensAt" TIMESTAMP(3),
ADD COLUMN     "studentRegistrationClosesAt" TIMESTAMP(3),
ADD COLUMN     "studentRegistrationMode" "StudentRegistrationMode" NOT NULL DEFAULT 'AUTO',
ADD COLUMN     "slotWindowStartMinutes" INTEGER NOT NULL DEFAULT 790,
ADD COLUMN     "slotWindowEndMinutes" INTEGER NOT NULL DEFAULT 950,
ADD COLUMN     "slotIntervalMinutes" INTEGER NOT NULL DEFAULT 8;
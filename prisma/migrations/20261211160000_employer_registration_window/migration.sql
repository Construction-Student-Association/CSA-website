-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "employerRegistrationOpensAt" TIMESTAMP(3),
ADD COLUMN     "employerRegistrationClosesAt" TIMESTAMP(3),
ADD COLUMN     "employerRegistrationMode" "StudentRegistrationMode" NOT NULL DEFAULT 'AUTO';
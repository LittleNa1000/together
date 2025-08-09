-- AlterTable
ALTER TABLE "User" ADD COLUMN     "bypassBlock" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "channel" TEXT NOT NULL DEFAULT 'group';

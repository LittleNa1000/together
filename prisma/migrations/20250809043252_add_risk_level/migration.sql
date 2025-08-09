-- AlterTable
ALTER TABLE "Transaction" ALTER COLUMN "location" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "riskLevel" INTEGER NOT NULL DEFAULT 0;

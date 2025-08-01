/*
  Warnings:

  - The primary key for the `Wallet` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Changed the type of `walletId` on the `Wallet` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Wallet" DROP CONSTRAINT "Wallet_pkey",
DROP COLUMN "walletId",
ADD COLUMN     "walletId" UUID NOT NULL,
ADD CONSTRAINT "Wallet_pkey" PRIMARY KEY ("walletId");

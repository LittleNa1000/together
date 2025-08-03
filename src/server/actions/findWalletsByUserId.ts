"use server";
import { db } from "../db";
import type { Wallet } from "@prisma/client";
async function findWalletsByUserId(userId: string): Promise<Wallet[]> {
  try {
    const wallets = await db.wallet.findMany({
      where: { userId },
    });
    return wallets;
  } catch (error) {
    console.error("Error finding wallets by userId:", error);
    throw new Error("Could not retrieve wallets for the user.");
  }
}

export default findWalletsByUserId;

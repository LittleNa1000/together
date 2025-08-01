"use server";

import { db } from "../db";

async function createWallet(
  number: string,
  name: string,
  provider: string,
  userId: string,
) {
  const wallet = await db.wallet.create({
    data: {
      number,
      name,
      provider,
      userId,
    },
  });
  return wallet;
}

export default createWallet;

"use server";

import { db } from "../db";

async function createTransaction(
  amount: number,
  from: string,
  to: string,
  provider: string,
  status: string,
  device: string,
  location: string,
) {
  const transaction = await db.transaction.create({
    data: {
      amount,
      from,
      to,
      provider,
      status,
      device,
      location,
    },
  });
  return transaction;
}

export default createTransaction;

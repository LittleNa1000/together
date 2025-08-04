"use server";

import { db } from "../db";

async function flagAndCreateTransaction(
  amount: number,
  from: string,
  to: string,
  provider: string,
  status: string,
  location: string,
  device?: string,
  message?: string,
) {
  // TODO: fraud detection
  const transaction = await db.transaction.create({
    data: {
      amount,
      from,
      to,
      provider,
      status,
      device,
      location,
      message,
    },
  });
  return transaction;
}

export default flagAndCreateTransaction;

"use server";
import { db } from "../db";
async function findTransactionById(transactionId: string, onlyStatus = false) {
  try {
    const transaction = await db.transaction.findFirst({
      where: { transactionId },
      select: onlyStatus ? { status: true } : undefined,
    });
    return transaction;
  } catch (error) {
    console.error("Error finding transaction by transactionId:", error);
    throw new Error("Could not retrieve transaction for the user.");
  }
}

export default findTransactionById;

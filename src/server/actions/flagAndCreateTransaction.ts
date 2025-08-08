"use server";

import { approvalBubble } from "~/flex-messages/approval";
import { db } from "../db";
import { sentFlex } from "../line";
import { formatDateTime } from "~/lib/utils";
import { flagTransaction } from "~/lib/geniusAlgorithm";

async function flagAndCreateTransaction(
  amount: number,
  from: string,
  to: string,
  provider: string,
  location: string,
  device?: string,
  message?: string,
) {
  try {
    const walletWithUser = await db.wallet.findFirst({
      where: { number: from },
      include: {
        user: true,
      },
    });

    const { status, type, reason } = flagTransaction(
      amount,
      from,
      to,
      provider,
      location,
      device,
      message,
      walletWithUser?.user,
    );

    if (status === "approved" || !walletWithUser?.user.groupId) {
      return await db.transaction.create({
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
    }

    const [transaction, adminusers] = await db.$transaction([
      db.transaction.create({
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
      }),
      db.user.findMany({
        where: {
          groupId: walletWithUser.user.groupId,
          OR: [{ role: "admin" }, { role: "owner" }],
        },
        select: { userId: true, displayName: true },
      }),
    ]);

    let messageResponse = null;
    const adminDisplayNames = adminusers
      .map((user) => user.displayName)
      .join(", ");

    messageResponse = await sentFlex(
      walletWithUser.user.groupId,
      approvalBubble(
        amount,
        formatDateTime(transaction.createdAt),
        walletWithUser.user.displayName,
        walletWithUser.user.limit,
        to,
        adminDisplayNames,
        transaction.transactionId,
        message,
        ["คุณไม่เคยอนุมัติบัญชีปลายทางนี้มาก่อน", "test"],
      ),
      `${walletWithUser.user.displayName} ต้องการโอนเงิน ${amount} บาท โปรดตรวจสอบเพื่ออนุมัติหรือปฏิเสธ`,
    );
    const [flag] = await db.$transaction([
      db.flag.create({
        data: {
          transactionId: transaction.transactionId,
          userId: walletWithUser.user.userId,
          type,
          reason,
        },
      }),
      db.transaction.update({
        where: { transactionId: transaction.transactionId },
        data: {
          quoteToken: messageResponse?.sentMessages[0]?.quoteToken,
        },
      }),
    ]);
    return transaction;
  } catch (error) {
    console.error("Error in flagAndCreateTransaction:", error);
    throw new Error("Failed to process transaction.");
  }
}

export default flagAndCreateTransaction;

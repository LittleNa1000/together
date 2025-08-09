"use server";

import { approvalBubble } from "~/flex-messages/approval";
import { db } from "../db";
import { sentFlex } from "../line";
import { formatDateTime } from "~/lib/utils";
import { flagTransaction } from "~/lib/geniusAlgorithm";
import { warningBubble } from "~/flex-messages/warning";

async function flagAndCreateTransaction(
  amount: number,
  from: string,
  to: string,
  provider: string,
  location: string,
  balance: number,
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
    let status = " ",
      type = "",
      reason = "";
    const result = flagTransaction(
      amount,
      from,
      to,
      provider,
      location,
      balance,
      device,
      message,
      walletWithUser?.user,
    );
    status = result.status;
    type = result.type;
    reason = result.reason;

    if (walletWithUser?.user.bypassBlock) {
      status = "approved";
    }

    if (type === "" || !walletWithUser?.user.groupId) {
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

    const [transaction, adminusers, group] = await db.$transaction([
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
      db.group.findUnique({
        where: { groupId: walletWithUser.user.groupId },
        select: { groupId: true, holdDuration: true },
      }),
    ]);

    let messageResponse = null;
    const adminDisplayNames = adminusers
      .map((user) => user.displayName)
      .join(", ");
    const approvedDate = new Date(
      transaction.createdAt.getTime() + (group?.holdDuration ?? 0) * 60 * 1000,
    );
    const senderId =
      walletWithUser.user.channel === "private" && adminusers[0]?.userId
        ? adminusers[0].userId
        : walletWithUser.user.groupId;
    if (type === "limit" && !walletWithUser.user.bypassBlock) {
      messageResponse = await sentFlex(
        senderId,
        approvalBubble(
          amount,
          formatDateTime(transaction.createdAt),
          walletWithUser.user.displayName,
          walletWithUser.user.limit,
          to,
          adminDisplayNames,
          transaction.transactionId,
          formatDateTime(approvedDate),
          message,
          ["คุณไม่เคยอนุมัติบัญชีปลายทางนี้มาก่อน"],
        ),
        `${walletWithUser.user.displayName} ต้องการโอนเงิน ${amount} บาท โปรดตรวจสอบเพื่ออนุมัติหรือปฏิเสธ`,
      );
    } else {
      messageResponse = await sentFlex(
        senderId,
        warningBubble(
          amount,
          formatDateTime(transaction.createdAt),
          walletWithUser.user.displayName,
          to,
          [...[reason], ...["คุณไม่เคยอนุมัติบัญชีปลายทางนี้มาก่อน"]],
        ),
        `${walletWithUser.user.displayName} โอนเงิน ${amount} บาท โปรดตรวจสอบ`,
      );
    }

    await db.$transaction([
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
      db.user.update({
        where: { userId: walletWithUser.user.userId },
        data: {
          riskLevel: { increment: 1 },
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

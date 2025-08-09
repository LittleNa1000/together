import {
  type Group,
  type JoinEvent,
  type MemberJoinEvent,
  type MessageEvent,
  type PostbackEvent,
} from "@line/bot-sdk";
import { replyFlex, replyText } from "./line";
import { approvalBubble } from "~/flex-messages/approval";
import { db } from "./db";
import { warningBubble } from "~/flex-messages/warning";
import { welcomeBubble } from "~/flex-messages/welcome";
import type { PostbackData } from "~/lib/types";

export async function handleMessageEvent(event: MessageEvent) {
  const message = event.message;
  if (message.type === "text" && message.text === "test") {
    // const messageResponse = await replyFlex(
    //   event.replyToken,
    //   approvalBubble(
    //     30000,
    //     "7 Jul 25 11:28 PM",
    //     "Little",
    //     10000,
    //     "101-847416-2",
    //     "Mom, Dad",
    //     "568a1518-4e07-4b14-8055-592a263035f1",
    //     "จ่ายค่าเทอม",
    //     ["คุณไม่เคยอนุมัติบัญชีปลายทางนี้มาก่อน", "test"],
    //   ),
    //   `${"Little"} ต้องการโอนเงิน ${"30000"} บาท โปรดตรวจสอบเพื่ออนุมัติหรือปฏิเสธ`,
    // );
    // const messageResponse = await replyFlex(
    //   event.replyToken,
    //   warningBubble(
    //     30000,
    //     "7 Jul 25 11:28 PM",
    //     "Little",
    //     "101-847416-2",
    //     ["คุณไม่เคยอนุมัติบัญชีปลายทางนี้มาก่อน", "test"],
    //     "Mom, Dad",
    //     "568a1518-4e07-4b14-8055-592a263035f1",
    //   ),
    //   `${"Little"} ต้องการโอนเงิน ${"30000"} บาท โปรดตรวจสอบเพื่ออนุมัติหรือปฏิเสธ`,
    // );
    // await db.transaction.update({
    //   where: { transactionId: "568a1518-4e07-4b14-8055-592a263035f1" },
    //   data: {
    //     quoteToken: messageResponse?.sentMessages[0]?.quoteToken,
    //   },
    // });
    // await replyText(event.replyToken, "สถานะเอกสาร");
  }
}

export async function handleJoinEvent(event: JoinEvent) {
  if (event.source.type === "group") {
    const groupId = event.source.groupId;
    await replyFlex(
      event.replyToken,
      welcomeBubble(groupId),
      "ยินดีต้อนรับสู่ Together Family Wallet",
    );
  }
}

export async function handlePostbackEvent(event: PostbackEvent) {
  const data = JSON.parse(event.postback.data) as PostbackData;
  if (data.action === "approve") {
    try {
      const { transactionId } = data;
      const { userId, groupId } = event.source as Group;
      const user = await db.user.findUnique({ where: { userId } });
      // if (!user) return;
      if (!user || user.groupId !== groupId || user.role === "member") return;

      const transaction = await db.transaction.update({
        where: { transactionId, status: "pending" },
        data: { status: "approved", approvedBy: userId },
        select: {
          quoteToken: true,
        },
      });

      await replyText(
        event.replyToken,
        `คำขอถูกอนุมัติโดย ${user.displayName}`,
        transaction.quoteToken ?? undefined,
      );
    } catch (error) {
      console.error("Error approving transaction:", error);
    }
  } else if (data.action === "reject") {
    try {
      const { transactionId } = data;
      const { userId, groupId } = event.source as Group;
      const user = await db.user.findUnique({ where: { userId } });
      // if (!user) return;
      if (!user || user.groupId !== groupId || user.role === "member") return;

      const transaction = await db.transaction.update({
        where: { transactionId, status: "pending" },
        data: { status: "rejected", approvedBy: userId },
        select: {
          quoteToken: true,
        },
      });

      await replyText(
        event.replyToken,
        `คำขอถูกปฏิเสธโดย ${user.displayName}`,
        transaction.quoteToken ?? undefined,
      );
    } catch (error) {
      console.error("Error rejecting transaction:", error);
    }
  }
}

export async function handleMemberJoinedEvent(event: MemberJoinEvent) {
  if (event.source.type === "group") {
    const groupId = event.source.groupId;
    await replyFlex(
      event.replyToken,
      welcomeBubble(groupId),
      "ยินดีต้อนรับสมาชิกใหม่!",
    );
  }
}

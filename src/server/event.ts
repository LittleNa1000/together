import { type JoinEvent, type MessageEvent } from "@line/bot-sdk";
import { replyFlex, replyText } from "./line";
// import { documentStatusFlex } from "@/flex-messages/document-status";

export async function handleMessageEvent(event: MessageEvent) {
  const message = event.message;
  if (message.type === "text" && message.text === "สถานะเอกสาร") {
    // await replyFlex(event.replyToken, documentStatusFlex, "สถานะเอกสาร");
    await replyText(event.replyToken, "สถานะเอกสาร");
  }
}

export async function handleJoinEvent(event: JoinEvent) {
  if (event.source.type === "group") {
    const groupId = event.source.groupId;
    // await replyFlex(event.replyToken, documentStatusFlex, "สถานะเอกสาร");
    await replyText(event.replyToken, "Group joined: " + groupId);
  }
}

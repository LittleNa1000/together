import {
  handleJoinEvent,
  handleMemberJoinedEvent,
  handleMessageEvent,
  handlePostbackEvent,
} from "~/server/event";
import { type WebhookEvent, type WebhookRequestBody } from "@line/bot-sdk";
import { type NextRequest, NextResponse } from "next/server";

export async function GET() {
  return new NextResponse("GET request to webhook");
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as WebhookRequestBody;
  if (!body.events[0]) {
    return new NextResponse("No events");
  }
  await Promise.all(
    body.events.map(async (event: WebhookEvent) => {
      console.log("Received event:", event);

      if (event.type === "message") {
        await handleMessageEvent(event);
      } else if (event.type === "join") {
        await handleJoinEvent(event);
      } else if (event.type === "postback") {
        await handlePostbackEvent(event);
      } else if (event.type === "memberJoined") {
        await handleMemberJoinedEvent(event);
      }
    }),
  );
  return new NextResponse("POST request to webhook");
}

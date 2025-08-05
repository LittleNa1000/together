import type { messagingApi } from "@line/bot-sdk";

export const reasonsAsFlex = (
  reasons: string[],
): messagingApi.FlexComponent[] =>
  reasons.map((reason) => ({
    type: "text",
    text: `⚠️ ${reason}`,
    size: "sm",
    color: "#ccbc06",
  }));

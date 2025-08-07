"use server";

import { messagingApi } from "@line/bot-sdk";

const client = new messagingApi.MessagingApiClient({
  channelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN ?? "",
});

export const replyText = async (
  replyToken: string,
  text: string,
  quoteToken?: string,
) => {
  const sentMessages = await client
    .replyMessage({
      replyToken,
      messages: [
        {
          type: "text",
          text,
          quoteToken,
        },
      ],
    })
    .catch((e: string) => {
      console.log(e);
      return null;
    });
  return sentMessages;
};

export const replyFlex = async (
  replyToken: string,
  flex: messagingApi.FlexContainer,
  altText: string,
) => {
  const sentMessages = await client
    .replyMessage({
      replyToken,
      messages: [
        {
          type: "flex",
          altText,
          contents: flex,
        },
      ],
    })
    .catch((e: string) => {
      console.log(e);
      return null;
    });
  return sentMessages;
};

export const sentFlex = async (
  lineUid: string,
  flex: messagingApi.FlexContainer,
  altText: string,
) => {
  const sentMessages = await client
    .pushMessage({
      to: lineUid,
      messages: [{ type: "flex", altText, contents: flex }],
    })
    .catch((e: string) => {
      console.log(e);
      return null;
    });
  return sentMessages;
};

export const getGroupInfo = async (groupId: string) => {
  try {
    return await client.getGroupSummary(groupId);
  } catch (error) {
    console.error("Error fetching group info:", error);
    return null;
  }
};

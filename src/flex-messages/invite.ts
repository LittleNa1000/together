import type { FlexBubble } from "@line/bot-sdk";

export const inviteBubble = (
  groupName: string,
  groupId: string,
): Omit<FlexBubble, "action"> => ({
  type: "bubble",
  size: "kilo",
  body: {
    type: "box",
    layout: "vertical",
    contents: [
      {
        type: "image",
        url: "https://together-pi.vercel.app/together.jpg",
      },
      {
        type: "box",
        layout: "vertical",
        margin: "sm",
        spacing: "sm",
        contents: [
          {
            type: "text",
            text: "กดเพื่อเข้า Family Wallet ของ",
            align: "center",
            weight: "bold",
          },
          {
            type: "text",
            text: groupName,
            align: "center",
            weight: "bold",
          },
          {
            type: "text",
            text: "และเริ่มใช้งาน Together ได้เลย",
            weight: "bold",
            align: "center",
          },
        ],
      },
      {
        type: "box",
        layout: "vertical",
        contents: [
          {
            type: "button",
            style: "primary",
            height: "sm",
            action: {
              type: "uri",
              label: "เข้ากลุ่ม",
              uri: `https://liff.line.me/2007846639-Om0QZZ4Q?groupId=${groupId}`,
            },
            color: "#FE8724",
          },
        ],
        flex: 0,
        margin: "lg",
      },
    ],
  },
});

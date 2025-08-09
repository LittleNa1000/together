import type { messagingApi } from "@line/bot-sdk";

export const welcomeBubble = (groupId: string): messagingApi.FlexContainer => ({
  type: "bubble",
  size: "kilo",
  body: {
    type: "box",
    layout: "vertical",
    contents: [
      {
        type: "text",
        text: "ยินดีต้อนรับสู่ Together,",
        weight: "bold",
        size: "lg",
        align: "center",
      },
      {
        type: "text",
        text: "Family Wallet",
        weight: "bold",
        size: "lg",
        align: "center",
      },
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
            text: "ช่วยคุณปกป้องคนที่คุณรัก",
            size: "md",
            align: "center",
          },
          {
            type: "text",
            text: "จากภัยออนไลน์ ใช้ง่าย",
            size: "md",
            align: "center",
            margin: "none",
          },
          {
            type: "text",
            text: "ดูแลได้ทั้งครอบครัว",
            size: "md",
            align: "center",
            margin: "none",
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
            height: "md",
            action: {
              type: "uri",
              label: "เริ่มต้นใช้งาน",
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

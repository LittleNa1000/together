import { type messagingApi } from "@line/bot-sdk";
import { reasonsAsFlex } from "./reasons";

export const warningBubble = (
  amount: number,
  dateString: string,
  name: string,
  to: string,
  reasons: string[],
  adminNames?: string,
  transactionId?: string,
): messagingApi.FlexContainer => ({
  type: "bubble",
  body: {
    type: "box",
    layout: "vertical",
    contents: [
      {
        type: "text",
        text: "⚠️ Transaction Warning ⚠️",
        weight: "bold",
        color: "#f5aa0a",
        size: "sm",
      },
      {
        type: "text",
        text: `฿ ${amount}`,
        weight: "bold",
        size: "xxl",
        margin: "md",
      },
      {
        type: "text",
        text: dateString,
        size: "xs",
        color: "#aaaaaa",
        wrap: true,
      },
      {
        type: "separator",
        margin: "md",
      },
      {
        type: "box",
        layout: "vertical",
        margin: "lg",
        spacing: "sm",
        contents: [
          {
            type: "box",
            layout: "horizontal",
            contents: [
              {
                type: "text",
                text: "ผู้โอน",
                size: "sm",
                color: "#555555",
                flex: 0,
              },
              {
                type: "box",
                layout: "vertical",
                contents: [
                  {
                    type: "box",
                    layout: "horizontal",
                    contents: [
                      {
                        type: "text",
                        text: name,
                        align: "end",
                      },
                    ],
                  },
                  {
                    type: "text",
                    text: "TrueMoney Wallet",
                  },
                ],
                alignItems: "flex-end",
              },
            ],
          },
          {
            type: "separator",
            margin: "sm",
          },
          {
            type: "box",
            layout: "horizontal",
            contents: [
              {
                type: "text",
                text: "ผู้รับ",
                size: "sm",
                color: "#555555",
                flex: 0,
              },
              {
                type: "box",
                layout: "vertical",
                contents: [
                  {
                    type: "box",
                    layout: "horizontal",
                    contents: [
                      {
                        type: "text",
                        text: to,
                        align: "end",
                      },
                    ],
                  },
                  {
                    type: "text",
                    text: "TrueMoney Wallet",
                  },
                ],
                alignItems: "flex-end",
              },
            ],
            margin: "lg",
          },
        ],
      },
      {
        type: "separator",
        margin: "sm",
      },
      {
        type: "box",
        layout: "horizontal",
        contents: [
          {
            type: "text",
            text: "การโอนน่าสงสัยเนื่องจาก",
            size: "sm",
            color: "#555555",
            flex: 0,
          },
        ],
        margin: "sm",
      },
      {
        type: "box",
        layout: "vertical",
        contents: reasonsAsFlex(reasons),
        margin: "xs",
      },
      //   If config is block and approve.
      {
        type: "box",
        layout: "vertical",
        contents: transactionId
          ? [
              {
                type: "box",
                layout: "horizontal",
                contents: [
                  {
                    type: "text",
                    text: "รอการอนุมัติจาก",
                    size: "sm",
                    color: "#555555",
                    flex: 0,
                  },
                  {
                    type: "box",
                    layout: "vertical",
                    contents: [
                      {
                        type: "text",
                        text: adminNames,
                      },
                    ],
                    alignItems: "flex-end",
                  },
                ],
                margin: "md",
              },
              {
                type: "separator",
                margin: "md",
              },
              {
                type: "box",
                layout: "vertical",
                contents: [
                  {
                    type: "button",
                    action: {
                      type: "postback",
                      label: "ปฏิเสธ",
                      data: JSON.stringify({
                        action: "reject",
                        transactionId,
                      }),
                    },
                    color: "#d13219",
                    height: "sm",
                  },
                  {
                    type: "button",
                    action: {
                      type: "postback",
                      label: "อนุมัติ",
                      data: JSON.stringify({
                        action: "approve",
                        transactionId,
                      }),
                    },
                    style: "primary",
                    height: "sm",
                  },
                ],
              },
            ]
          : [],
      },
    ],
  },
  styles: {
    footer: {
      separator: true,
    },
  },
});

import type { messagingApi } from "@line/bot-sdk";
import { reasonsAsFlex } from "./reasons";

export const approvalBubble = (
  amount: number,
  dateString: string,
  name: string,
  limit: number,
  to: string,
  adminNames: string,
  transactionId: string,
  approvedDate: string,
  message?: string,
  reasons?: string[],
): messagingApi.FlexContainer => ({
  type: "bubble",
  body: {
    type: "box",
    layout: "vertical",
    contents: [
      {
        type: "text",
        text: "Transaction Approval",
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
        type: "text",
        text: `ref: ${transactionId}`,
        size: "xxs",
        color: "#aaaaaa",
        wrap: true,
      },
      {
        type: "separator",
        margin: "xxl",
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
            type: "box",
            layout: "horizontal",
            contents: [
              {
                type: "text",
                text: `Limited to ฿${limit.toFixed(2)}/transaction`,
                size: "xxs",
                color: "#63615c",
                align: "end",
              },
            ],
          },

          {
            type: "box",
            layout: "horizontal",
            contents: message
              ? [
                  {
                    type: "text",
                    text: "ข้อความ",
                    size: "sm",
                    color: "#555555",
                    flex: 0,
                  },
                  {
                    type: "text",
                    text: message,
                    align: "end",
                  },
                ]
              : [],
          },
          {
            type: "separator",
            margin: "md",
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
          {
            type: "box",
            layout: "vertical",
            contents: reasonsAsFlex(reasons ?? []),
          },
        ],
      },
      {
        type: "separator",
        margin: "xxl",
      },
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
        type: "box",
        layout: "horizontal",
        contents: [
          {
            type: "text",
            text: "หรืออนุมัติ Auto เมื่อถึง",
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
                text: approvedDate,
              },
            ],
            alignItems: "flex-end",
          },
        ],
        margin: "md",
      },
      {
        type: "separator",
        margin: "xxl",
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
    ],
  },
  styles: {
    footer: {
      separator: true,
    },
  },
});

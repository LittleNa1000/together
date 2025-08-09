import type { User } from "@prisma/client";

export function flagTransaction(
  amount: number,
  from: string,
  to: string,
  provider: string,
  location: string,
  balance: number,
  device?: string,
  message?: string,
  user?: User,
) {
  let status = "approved",
    type = "",
    reason = "";
  if (!user?.groupId) return { status, type, reason };

  if (user.limit > 0 && user.limit < amount) {
    status = "pending";
    type = "limit";
    reason = `จำนวนเงินเกินที่กำหนดไว้ (${user.limit} ฿)`;
  } else if (amount >= balance) {
    status = "approved";
    type = "suspicious";
    reason = `โอนเงินโดยใช้เงินทั้งหมดในกระเป๋าตัง`;
  }
  return { status, type, reason };
}

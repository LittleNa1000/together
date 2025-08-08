import type { User } from "@prisma/client";

export function flagTransaction(
  amount: number,
  from: string,
  to: string,
  provider: string,
  location: string,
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
    reason = `Limit exceeded: attempted ${amount}, limit is ${user.limit}`;
  }
  return { status, type, reason };
}

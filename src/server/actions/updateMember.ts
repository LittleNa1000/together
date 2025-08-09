"use server";

import type { User } from "@prisma/client";
import { db } from "../db";

async function updateMember(member: User, data: Partial<User>, updater: User) {
  if (updater.role === "member" || updater.groupId !== member.groupId) {
    throw new Error("You do not have permission to update this user.");
  }
  if (data.role === "owner" && updater.role !== "owner") {
    throw new Error("Only owner can assign owner role.");
  }

  const user = await db.user.update({
    where: { userId: member.userId },
    data,
  });
  return user;
}

export default updateMember;

"use server";

import type { Group, User } from "@prisma/client";
import { db } from "../db";

async function updateGroup(group: Group, data: Partial<Group>, updater: User) {
  if (updater.role === "member" || updater.groupId !== group.groupId) {
    throw new Error("You do not have permission to update this user.");
  }

  const updatedGroup = await db.group.update({
    where: { groupId: group.groupId },
    data,
  });
  return updatedGroup;
}

export default updateGroup;

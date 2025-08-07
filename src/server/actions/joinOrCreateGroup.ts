"use server";
import { db } from "../db";
import type { Group, User } from "@prisma/client";
import { getGroupInfo } from "../line";
async function joinOrCreateGroup(
  user: User,
  groupId: string,
): Promise<{ updatedGroup: Group; updatedUser: User }> {
  try {
    const group = await db.group.findUnique({
      where: { groupId },
    });
    if (group) {
      const [updatedGroup, updatedUser] = await db.$transaction([
        db.group.update({
          where: { groupId },
          data: { count: { increment: 1 } },
        }),
        db.user.update({
          where: { userId: user.userId },
          data: { groupId, role: "member", limit: 0 },
        }),
      ]);
      return { updatedGroup, updatedUser };
    } else {
      const summary = await getGroupInfo(groupId);
      if (!summary) throw new Error("Group summary not found");
      const [createdGroup, updatedUser] = await db.$transaction([
        db.group.create({
          data: {
            groupId,
            groupName: summary.groupName,
            pictureUrl: summary?.pictureUrl,
            holdDuration: 0,
            count: 1,
          },
        }),
        db.user.update({
          where: { userId: user.userId },
          data: { groupId, role: "owner", limit: 0 },
        }),
      ]);

      return { updatedGroup: createdGroup, updatedUser };
    }
  } catch (error) {
    console.error("Error join or create group:", error);
    throw new Error("Could not join or create group.");
  }
}

export default joinOrCreateGroup;

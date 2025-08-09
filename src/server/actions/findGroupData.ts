"use server";
import { db } from "../db";
import type { Group, User } from "@prisma/client";

async function findGroupDataByGroupId(
  groupId: string,
): Promise<{ group: Group | null; users: User[] }> {
  try {
    const [group, users] = await db.$transaction([
      db.group.findFirst({ where: { groupId } }),
      db.user.findMany({ where: { groupId } }),
    ]);
    return { group, users };
  } catch (error) {
    console.error("Error finding group data by groupId:", error);
    throw new Error("Could not retrieve group data for the user.");
  }
}

export default findGroupDataByGroupId;

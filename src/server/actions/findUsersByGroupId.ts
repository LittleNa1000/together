"use server";
import { db } from "../db";
import type { User } from "@prisma/client";
async function findUsersByGroupId(groupId: string): Promise<User[]> {
  try {
    const users = await db.user.findMany({
      where: { groupId },
    });
    return users;
  } catch (error) {
    console.error("Error finding users by groupId:", error);
    throw new Error("Could not retrieve users for the user.");
  }
}

export default findUsersByGroupId;

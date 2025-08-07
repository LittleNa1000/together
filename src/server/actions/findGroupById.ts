"use server";
import { db } from "../db";
async function findGroupById(groupId: string) {
  try {
    const group = await db.group.findFirst({
      where: { groupId },
    });
    return group;
  } catch (error) {
    console.error("Error finding group by groupId:", error);
    throw new Error("Could not retrieve group for the user.");
  }
}

export default findGroupById;

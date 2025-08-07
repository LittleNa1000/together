"use server";

import type { LineProfile } from "~/providers/liff-provider";
import { db } from "../db";

async function findOrCreateUser(lineProfile: LineProfile) {
  const { userId, displayName, pictureUrl, statusMessage } = lineProfile;
  const foundUser = await db.user.findUnique({
    where: { userId },
  });

  if (foundUser) return foundUser;

  const newUser = await db.user.create({
    data: {
      userId,
      displayName,
      pictureUrl,
      statusMessage,
      groupId: null,
      limit: 0,
      role: "member",
    },
  });

  return newUser;
}
export default findOrCreateUser;

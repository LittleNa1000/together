"use client";

import { useEffect } from "react";
import { localStorageUtil } from "~/lib/localStorage";
import { type LocalWallet } from "~/lib/types";
import { generatePhoneNumber } from "~/lib/utils";

export const START_BALANCE = 100000;

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  useEffect(() => {
    const trueWallet = localStorageUtil.get<LocalWallet>("trueWallet");
    if (!trueWallet?.balance) {
      localStorageUtil.set<LocalWallet>("trueWallet", {
        number: generatePhoneNumber(),
        name: "",
        provider: "truewallet",
        balance: START_BALANCE,
      });
    }
  }, []);

  return <>{children}</>;
}

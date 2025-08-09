"use client";

import { useEffect } from "react";
import { localStorageUtil, START_BALANCE } from "~/lib/localStorage";
import { type LocalWallet } from "~/lib/types";
import { generatePhoneNumber } from "~/lib/utils";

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

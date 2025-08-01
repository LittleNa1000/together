"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "~/components/ui/button";
import { ArrowRight } from "lucide-react";
import type { LocalWallet } from "~/lib/types";
import { localStorageUtil } from "~/lib/localStorage";
import { useSearchParams } from "next/navigation";
import createWallet from "~/server/actions/createWallet";

const TrueWalletLogo = () => (
  <div className="flex items-center">
    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400">
      <span className="text-lg font-bold text-white">W</span>
    </div>
  </div>
);

const TogetherLogo = () => (
  <div className="flex items-center">
    <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 via-red-500 to-green-500">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
        <div className="h-4 w-4 rounded-full bg-gradient-to-br from-orange-400 to-red-400"></div>
      </div>
      <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-green-500"></div>
    </div>
  </div>
);

export default function BindTrueWalletAccount() {
  const [localWallet, setLocalWallet] = useState<LocalWallet | null>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    const wallet = localStorageUtil.get<LocalWallet>("trueWallet");
    setLocalWallet(wallet);
  }, []);

  const onClickBindTrueWallet = async () => {
    const userId = searchParams.get("userId");

    if (!localWallet || !userId) {
      console.error("Invalid input");
      return;
    }
    await createWallet(
      localWallet.number,
      localWallet.name,
      localWallet.provider,
      userId,
    );

    window.location.href = "https://line.me/R/oaMessage/%40435qxjob";
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md overflow-hidden rounded-lg bg-white shadow-lg">
        {/* Header */}
        <div className="border-b bg-gray-100 px-6 py-4">
          <h1 className="text-center text-lg font-semibold text-gray-900">
            Bind TrueWallet account
          </h1>
        </div>

        {/* Content */}
        <div className="px-6 py-8">
          {/* Wallet Connection Visual */}
          <div className="mb-8 flex items-center justify-center">
            <div className="flex flex-col items-center">
              <TrueWalletLogo />
              <div className="mt-3 text-center">
                <div className="font-semibold text-gray-900">
                  TrueMoney Wallet
                </div>
                <div className="text-sm text-gray-600">
                  {localWallet?.number}
                </div>
              </div>
            </div>

            <div className="mx-8">
              <ArrowRight className="h-6 w-6 text-gray-400" />
            </div>

            <div className="flex flex-col items-center">
              <TogetherLogo />
              <div className="mt-3 text-center">
                <div className="font-semibold text-gray-900">ToGether</div>
                <div className="text-sm text-gray-600">
                  {searchParams.get("name")}
                </div>
              </div>
            </div>
          </div>

          {/* Thai Description */}
          <div className="mb-8">
            <p className="mb-4 text-sm text-gray-700">
              คุณอนุญาตให้แอปพลิเคชัน ToGether เข้าถึง TrueWallet เพื่อ:
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start">
                <span className="mt-2 mr-3 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-gray-400"></span>
                Use TrueWallet profile info
              </li>
              <li className="flex items-start">
                <span className="mt-2 mr-3 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-gray-400"></span>
                Track Transactions
              </li>
              <li className="flex items-start">
                <span className="mt-2 mr-3 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-gray-400"></span>
                Notify suspicious transactions
              </li>
              <li className="flex items-start">
                <span className="mt-2 mr-3 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-gray-400"></span>
                Block transactions where amount is higher than specified until
                approved by admin
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link href="/cancel" className="block w-full">
              <Button
                variant="outline"
                className="w-full border-gray-300 py-3 text-gray-700 hover:bg-gray-50"
              >
                ยกเลิก
              </Button>
            </Link>

            <Button
              className="w-full bg-purple-600 py-3 text-white hover:bg-purple-700"
              onClick={onClickBindTrueWallet}
            >
              ยืนยัน
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

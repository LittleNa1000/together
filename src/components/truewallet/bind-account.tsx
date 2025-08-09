"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "~/components/ui/button";
import { ArrowRight } from "lucide-react";
import type { LocalWallet } from "~/lib/types";
import { localStorageUtil } from "~/lib/localStorage";
import createWallet from "~/server/actions/createWallet";
import Image from "next/image";

export default function BindTrueWalletAccount({
  userId,
  name,
}: {
  userId?: string;
  name?: string;
}) {
  const [localWallet, setLocalWallet] = useState<LocalWallet | null>(null);

  useEffect(() => {
    setTimeout(() => {
      const wallet = localStorageUtil.get<LocalWallet>("trueWallet");
      setLocalWallet(wallet);
    }, 0);
  }, []);

  const onClickBindTrueWallet = async () => {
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
              <Image
                alt="TrueMoney Wallet Logo"
                src="/truewallet.png"
                width={72}
                height={72}
                className="h-[60px] w-auto"
              />
              <div className="mt-3 text-center">
                <div className="font-semibold text-gray-900">
                  TrueMoney Wallet
                </div>
                <div className="text-sm text-gray-600">
                  {localWallet?.number ?? "กำลังโหลด..."}
                </div>
              </div>
            </div>

            <div className="mx-8">
              <ArrowRight className="h-6 w-6 text-gray-400" />
            </div>

            <div className="flex flex-col items-center justify-center">
              <Image
                alt="Together Logo"
                src="/together.jpg"
                width={91}
                height={78}
                className="h-[60px] w-auto"
              />

              <div className="mt-3 text-center">
                <div className="font-semibold text-gray-900">Together</div>
                <div className="text-sm text-gray-600">{name}</div>
              </div>
            </div>
          </div>

          {/* Thai Description */}
          <div className="mb-8">
            <p className="mb-4 text-sm text-gray-700">
              คุณอนุญาตให้แอปพลิเคชัน Together เข้าถึง TrueWallet เพื่อ:
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start">
                <span className="mt-2 mr-3 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-gray-400"></span>
                ใช้ข้อมูลโปรไฟล์ของ TrueWallet
              </li>
              <li className="flex items-start">
                <span className="mt-2 mr-3 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-gray-400"></span>
                ติดตามธุรกรรม
              </li>
              <li className="flex items-start">
                <span className="mt-2 mr-3 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-gray-400"></span>
                แจ้งเตือนเมื่อพบธุรกรรมที่น่าสงสัย
              </li>
              <li className="flex items-start">
                <span className="mt-2 mr-3 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-gray-400"></span>
                ระงับธุรกรรมที่มีจำนวนเงินสูงกว่าที่กำหนดจนกว่าจะได้รับการอนุมัติจากแอดมิน
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link href="/truewallet" className="block w-full">
              <Button
                variant="outline"
                className="w-full border-gray-300 py-3 text-gray-700 hover:bg-gray-50"
              >
                ยกเลิก
              </Button>
            </Link>

            <Button
              className="w-full bg-[#FE8724] py-3 text-white hover:bg-[#FE8724]/80"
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

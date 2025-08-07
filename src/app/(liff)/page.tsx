"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { Button } from "~/components/ui/button";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
import { useLiff } from "~/providers/liff-provider";
import { useEffect, useState } from "react";
import findWalletsByUserId from "~/server/actions/findWalletsByUserId";
import type { Wallet } from "@prisma/client";

export default function Dashboard() {
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const { liff, lineProfile } = useLiff();

  useEffect(() => {
    const fetchWallets = async (userId: string) => {
      try {
        const walletsData = await findWalletsByUserId(userId);
        setWallets(walletsData);
      } catch (error) {
        console.error("Error fetching wallets:", error);
      }
    };
    if (lineProfile) {
      void fetchWallets(lineProfile.userId);
    }
  }, [lineProfile]);

  // Mock data for family members
  const familyMembers = [
    {
      id: 1,
      name: "ลูกสาว",
      balance: "6,500 THB",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
    },
    {
      id: 2,
      name: "พ่อ",
      balance: "26,500 THB",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    },
    {
      id: 3,
      name: "แม่",
      balance: "26,500 THB",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    },
    {
      id: 4,
      name: "อาม่า",
      balance: "6,500 THB",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
    },
  ];

  const cardColors = [
    "bg-orange-300",
    "bg-green-400",
    "bg-blue-400",
    "bg-pink-400",
  ];

  const redirectToTrueWallet = () => {
    // Handle binding TrueWallet account
    console.log("Binding TrueWallet account...");
    liff?.openWindow({
      url: `https://838713a77b88.ngrok-free.app/truewallet/bind?userId=${lineProfile?.userId}&name=${encodeURIComponent(lineProfile?.displayName ?? "")}`,
      external: true,
    });
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_rgba(255,255,255,1)_0%,_rgba(249,225,219,1)_70%,_rgba(244,127,40,1)_90%,_rgba(219,62,27,1)_100%)]">
      {/* Header */}
      <div className="flex items-center justify-between bg-white p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-orange-500">
            <div className="h-6 w-6 rounded-full bg-white opacity-80"></div>
          </div>
          <span className="text-lg font-bold text-red-500">
            TOGETHER {liff?.isLoggedIn() ? "✅" : "❌"}
          </span>
        </div>
        <Button className="flex items-center gap-2 rounded-full bg-purple-600 px-4 py-2 text-sm text-white hover:bg-purple-700">
          <span className="bg-opacity-30 h-4 w-4 rounded bg-white"></span>
          Dashboard
        </Button>
      </div>

      <div className="space-y-6 p-4">
        {/* Wallet Section */}
        <div className="rounded-2xl bg-white p-4">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">
            บัญชีที่ผูกไว้
          </h2>

          <Swiper
            modules={[Pagination]}
            spaceBetween={16}
            slidesPerView={1}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet !bg-gray-300",
              bulletActiveClass: "swiper-pagination-bullet-active !bg-gray-600",
            }}
            className="wallet-swiper"
          >
            {wallets.map((wallet) => ( 
              <SwiperSlide key={wallet.walletId}>
                <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-red-500 to-orange-500">
                    <span className="text-xs font-bold text-white">W</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{wallet.name}</p>
                    <p className="text-sm text-gray-600">{wallet.number}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}

            {/* Add Wallet Button Slide */}
            <SwiperSlide>
              <div className="flex h-20 items-center justify-center rounded-xl bg-gray-50 p-4">
                <Button
                  onClick={redirectToTrueWallet}
                  className="flex items-center gap-2 rounded-full bg-purple-600 px-6 py-2 font-medium text-white hover:bg-purple-700"
                >
                  <span className="text-lg">+</span>
                  ผูกเพิ่ม
                </Button>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        {/* Family Section */}
        <div className="rounded-2xl bg-white p-4">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">
            ครอบครัวตัวป่วน (5)
          </h2>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {familyMembers.map((member, index) => (
              <div
                key={member.id}
                className={`${cardColors[index]} relative rounded-2xl p-4`}
              >
                <div className="mb-8 flex items-center gap-3">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <span className="font-medium text-gray-800">
                    {member.name}
                  </span>
                </div>

                <div className="mt-auto flex items-center justify-between">
                  <div>
                    <p className="mb-1 text-sm text-gray-700">โอนเงินสงสาร</p>
                    <p className="text-lg font-bold text-gray-800">
                      {member.balance}
                    </p>
                  </div>

                  <Button
                    size="sm"
                    variant="ghost"
                    className="bg-opacity-20 hover:bg-opacity-30 h-8 w-8 rounded-lg bg-black p-0 hover:bg-black"
                  >
                    <svg
                      className="h-4 w-4 text-gray-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                      />
                    </svg>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .wallet-swiper .swiper-pagination {
          position: static !important;
          margin-top: 16px !important;
        }

        .wallet-swiper .swiper-pagination-bullet {
          width: 8px !important;
          height: 8px !important;
          margin: 0 4px !important;
        }
      `}</style>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { Button } from "~/components/ui/button";
import { Settings, Users } from "lucide-react";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
import type { Group, User, Wallet } from "@prisma/client";
import { useLiff } from "~/providers/liff-provider";
import findWalletsByUserId from "~/server/actions/findWalletsByUserId";
import { useSearchParams } from "next/navigation";
import joinOrCreateGroup from "~/server/actions/joinOrCreateGroup";
import findGroupById from "~/server/actions/findGroupById";
import findUsersByGroupId from "~/server/actions/findUsersByGroupId";

export default function Dashboard() {
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [group, setGroup] = useState<Group | null>(null);
  // const [familyMembers, setFamilyMembers] = useState<User[]>([]);
  const { liff, lineProfile, user, updateUser } = useLiff();
  const searchParams = useSearchParams();

  useEffect(() => {
    const joinGroup = async (user: User, groupId: string) => {
      try {
        const { updatedGroup, updatedUser } = await joinOrCreateGroup(
          user,
          groupId,
        );
        setGroup(updatedGroup);
        updateUser(updatedUser);
      } catch (error) {
        console.error("Error join or create group:", error);
      }
    };
    const groupId = searchParams.get("groupId");
    if (!(user && groupId && user.groupId !== groupId)) return;
    void joinGroup(user, groupId);
  }, [user, searchParams]);

  useEffect(() => {
    const fetchWallets = async (userId: string) => {
      try {
        const walletsData = await findWalletsByUserId(userId);
        setWallets(walletsData);
      } catch (error) {
        console.error("Error fetching wallets:", error);
      }
    };
    if (!lineProfile) return;
    void fetchWallets(lineProfile.userId);
  }, [lineProfile]);

  useEffect(() => {
    const fetchGroup = async (groupId: string) => {
      try {
        const groupData = await findGroupById(groupId);
        setGroup(groupData);
      } catch (error) {
        console.error("Error fetching Group:", error);
      }
    };
    const fetchFamilyMembers = async (groupId: string) => {
      try {
        const users = await findUsersByGroupId(groupId);
        // setFamilyMembers(users);
      } catch (error) {
        console.error("Error fetching family members:", error);
      }
    };
    if (user?.groupId) void fetchGroup(user.groupId);
    if (!familyMembers && user?.groupId) void fetchFamilyMembers(user.groupId);
  }, [user]);

  // Mock data for family members
  const familyMembers = [
    {
      id: 1,
      name: "ลูกสาว",
      balance: "6,500 ฿",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      hasAlert: false,
    },
    {
      id: 2,
      name: "พ่อ",
      balance: "22,500 ฿",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      hasAlert: false,
    },
    {
      id: 3,
      name: "แม่",
      balance: "16,500 ฿",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      hasAlert: false,
    },
    {
      id: 4,
      name: "อาม่า",
      balance: "6,500 ฿",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
      hasAlert: true,
    },
  ];

  const redirectToTrueWallet = () => {
    liff?.openWindow({
      url: `${process.env.NEXT_PUBLIC_URL}/truewallet/bind?userId=${lineProfile?.userId}&name=${encodeURIComponent(lineProfile?.displayName ?? "")}`,
      external: true,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-orange-100 to-orange-200">
      {/* Header */}
      <div className="flex items-center justify-between bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-orange-500">
            <div className="h-6 w-6 rounded-full bg-white opacity-80"></div>
          </div>
          <span className="text-lg font-bold text-red-500">TOGETHER</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            {lineProfile?.pictureUrl && (
              <Image
                src={lineProfile.pictureUrl}
                alt="Profile"
                width={32}
                height={32}
                className="h-8 w-8 rounded-full object-cover"
              />
            )}
            <span className="text-sm font-medium text-gray-800">
              {lineProfile?.displayName ?? "พ่อ"}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-4">
        {/* Wallet Section */}
        <div className="rounded-2xl bg-white p-4 shadow-sm">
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

        {/* Announcement Section */}
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3 text-orange-600">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <p className="text-sm font-medium">อาม่าโอนไป 1000000000 รอบ</p>
          </div>
        </div>

        {/* Family Section */}
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-gray-800">
                {group?.groupName}
              </h2>
              <div className="flex items-center gap-1 text-gray-600">
                <Users className="h-4 w-4" />
                <span className="text-sm">{group?.count}</span>
              </div>
            </div>
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0 text-gray-600 hover:bg-gray-100"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {familyMembers.map((member, _) => (
              <div
                key={member.id}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-300 to-orange-400 shadow-sm"
              >
                {/* Orange background section */}
                <div className="p-4 pb-16">
                  <div className="flex items-center gap-3">
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      width={40}
                      height={40}
                      className="ring-opacity-50 h-10 w-10 rounded-full object-cover ring-2 ring-white"
                    />
                    <span className="font-medium text-white">
                      {member.name}
                    </span>
                  </div>
                </div>

                {/* White bottom section */}
                <div className="absolute right-0 bottom-0 left-0 rounded-t-2xl bg-white p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="mb-1 text-xs text-gray-600">โอนเงินสงสาร</p>
                      <p className="text-sm font-bold text-gray-800">
                        {member.balance}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {member.hasAlert && (
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100">
                          <svg
                            className="h-3 w-3 text-orange-600"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      )}
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100">
                        <svg
                          className="h-3 w-3 text-green-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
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

"use client";

import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { Button } from "~/components/ui/button";
import { Settings, Users, Shield, ChevronRight } from "lucide-react";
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
import MemberEditModal from "~/components/ui/liff/settings/wallet";
import FamilySettingsModal from "~/components/ui/liff/settings/family";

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
  const [memberModalOpen, setMemberModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<{
    id: number;
    name: string;
    balance: string;
    avatar: string;
    hasAlert: boolean;
    riskLevel: string;
  } | null>(null);
  const [familyModalOpen, setFamilyModalOpen] = useState(false);
  const [showGuidelines, setShowGuidelines] = useState(false);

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
      riskLevel: "ความเสี่ยงต่ำ",
    },
    {
      id: 2,
      name: "พ่อ",
      balance: "22,500 ฿",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      hasAlert: false,
      riskLevel: "ความเสี่ยงต่ำ",
    },
    {
      id: 3,
      name: "แม่",
      balance: "16,500 ฿",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      hasAlert: false,
      riskLevel: "ความเสี่ยงต่ำ",
    },
    {
      id: 4,
      name: "อาม่า",
      balance: "6,500 ฿",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
      hasAlert: true,
      riskLevel: "ความเสี่ยงสูง",
    },
  ];

  const redirectToTrueWallet = () => {
    liff?.openWindow({
      url: `${process.env.NEXT_PUBLIC_URL}/truewallet/bind?userId=${lineProfile?.userId}&name=${encodeURIComponent(lineProfile?.displayName ?? "")}`,
      external: true,
    });
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_rgba(255,255,255,1)_0%,_rgba(249,225,219,1)_80%,_rgba(244,127,40,1)_95%,_rgba(219,62,27,1)_100%)]">
      {/* Guidelines Modal */}
      {showGuidelines && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">การจัดการความปลอดภัยครอบครัว</h2>
              <button
                onClick={() => setShowGuidelines(false)}
                className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <span className="text-white text-lg">×</span>
              </button>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-gray-800 mb-3">สัญญาณเตือนการโกง</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>ขอโอนเงินด่วนโดยไม่มีเหตุผลชัดเจน</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>อ้างเป็นเจ้าหน้าที่ธนาคารขอข้อมูล</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>ลิงก์ปลอมที่ดูคล้ายเว็บไซต์จริง</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>การซื้อของออนไลน์ราคาถูกผิดปกติ</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-gray-800 mb-3">วิธีป้องกัน</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>ตรวจสอบข้อมูลก่อนโอนเงินทุกครั้ง</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>ไม่แชร์รหัส OTP หรือพินกับใคร</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>ใช้แอปธนาคารอย่างเป็นทางการเท่านั้น</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>สอบถามธนาคารโดยตรงหากสงสัย</span>
                  </li>
                </ul>
              </div>

              <div className="bg-red-50 rounded-xl p-4">
                <h3 className="font-bold text-red-600 mb-2">หากถูกโกงแล้ว</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-red-500">📞</span>
                    <span className="text-gray-700">โทรด่วน: <span className="font-bold">1333</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-red-500">🏦</span>
                    <span className="text-gray-700">หรือแจ้งธนาคารทันที</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <MemberEditModal
        open={memberModalOpen}
        onClose={() => setMemberModalOpen(false)}
        member={selectedMember}
        onRemove={() => {
          // Remove logic here
          setMemberModalOpen(false);
        }}
      />
      <FamilySettingsModal
        open={familyModalOpen}
        onClose={() => setFamilyModalOpen(false)}
      />

      {/* Header */}
      <div className="flex items-center justify-between bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-green-500">
            <div className="h-6 w-6 rounded-full bg-white opacity-80"></div>
          </div>
          <span className="text-lg font-bold text-orange-500">TOGETHER</span>
        </div>
        <div className="flex items-center gap-5">
        <div className="flex items-center gap-3">
          
          <button
            onClick={() => setShowGuidelines(true)}
            className="relative p-2 text-orange-500 hover:bg-orange-50 rounded-full transition-colors"
          >
            <Shield className="h-6 w-6" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
          </button>
        </div>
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
                    <span className="text-xs font-bold text-white">T</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">นกันต์ โชติ</p>
                    <p className="text-sm text-gray-600">089-xxx-xxxx</p>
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

        {/* Risk Alert Banner */}
        <div className="rounded-2xl bg-orange-50 p-4 shadow-sm border border-orange-200">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 flex-shrink-0 mt-0.5">
              <svg className="h-4 w-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-orange-800 mb-1">
                อาม่า มีการโอนเงินที่ผิดปกติทั้งหมด 10 ครั้ง
              </p>
              <p className="text-xs text-orange-700">
                แนะนำให้ตรวจสอบกิจกรรมและให้คำแนะนำเพิ่มเติม
              </p>
            </div>
            <button className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-200 text-orange-600 hover:bg-orange-300 transition-colors flex-shrink-0">
              <span className="text-sm">×</span>
            </button>
          </div>
        </div>

        {/* Family Section */}
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100">
                <Users className="h-4 w-4 text-orange-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-800">
                {group?.groupName}
              </h2>
              <div className="flex items-center gap-1 text-gray-600">
                <Users className="h-4 w-4" />
                <span className="text-sm">{group?.count}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {familyMembers.map((member, _) => (
              <div
                key={member.id}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-300 to-orange-400 shadow-sm cursor-pointer"
                onClick={() => {
                  setSelectedMember(member);
                  setMemberModalOpen(true);
                }}
              >
                {/* Orange background section */}
                <div className="p-4 pb-16">
                  <div className="flex items-start gap-3 min-h-22">
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-white ring-opacity-50"
                    />
                    <span className="font-bold text-white">
                      {member.name}
                    </span>
                  </div>
                </div>

                {/* White bottom section */}
                <div className="absolute right-0 bottom-0 left-0 rounded-t-2xl bg-white p-4">
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-gray-600">โอนเงินสูงสุด</p>
                      <p className="text-sm font-bold text-gray-800">
                        {member.balance}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">{member.riskLevel}</span>
                      <div className="flex items-center gap-2">
                        {member.hasAlert && (
                          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-100">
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
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100">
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
              </div>
            ))}
          </div>

          {/* Settings Button */}
          {/* <div className="mt-4 flex justify-end">
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0 text-gray-600 hover:bg-gray-100"
              onClick={() => setFamilyModalOpen(true)}
            >
              <Settings className="h-4 w-4" />
            </Button>
          </div> */}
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

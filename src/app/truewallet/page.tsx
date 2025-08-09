"use client";

import { useState } from "react";
import {
  Search,
  Bell,
  CreditCard,
  Smartphone,
  Car,
  FileText,
  Gift,
  Zap,
  Wifi,
  Phone,
  Gamepad2,
  ShoppingBag,
  Eye,
  EyeOff,
  Wallet,
  ChartNoAxesCombined,
  ArrowRight,
  BanknoteArrowUp,
  Scan,
  ScanBarcode,
  BanknoteArrowDown,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { localStorageUtil } from "~/lib/localStorage";
import type { LocalWallet } from "~/lib/types";
import { START_BALANCE } from "./layout";

export default function MobileWalletApp() {
  const [showBalance, setShowBalance] = useState(true);
  const wallet = localStorageUtil.get<LocalWallet>("trueWallet");
  const [balance, setBalance] = useState(wallet?.balance ?? 0);

  const resetBalance = () => {
    if (!wallet) return;
    localStorageUtil.set<LocalWallet>("trueWallet", {
      ...wallet,
      balance: START_BALANCE,
    });
    setBalance(START_BALANCE);
  };

  const services = [
    {
      icon: <CreditCard className="h-6 w-6" />,
      label: "บัตรเครดิต",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      label: "อุปกรณ์",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: <Car className="h-6 w-6" />,
      label: "Google Pay",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: <FileText className="h-6 w-6" />,
      label: "ประวัติ",
      color: "bg-gray-100 text-gray-600",
    },
    {
      icon: <Gift className="h-6 w-6" />,
      label: "โปรโมชั่น",
      color: "bg-pink-100 text-pink-600",
    },
    {
      icon: <Zap className="h-6 w-6" />,
      label: "ค่าไฟฟ้า",
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      icon: <Wifi className="h-6 w-6" />,
      label: "อินเทอร์เน็ต",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      label: "ค่าโทรศัพท์",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: <Gamepad2 className="h-6 w-6" />,
      label: "เกมส์",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: <ShoppingBag className="h-6 w-6" />,
      label: "ช้อปปิ้ง",
      color: "bg-orange-100 text-orange-600",
    },
    {
      icon: <ChartNoAxesCombined className="h-6 w-6" />,
      label: "ลงทุน",
      color: "bg-pink-100 text-pink-600",
    },
    {
      icon: <ArrowRight className="h-6 w-6" />,
      label: "ดูทั้งหมด",
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const promoCards = [
    {
      title: "Netflix ครบ",
      subtitle: "ในราคาเดียว",
      image: "🎬",
      color: "bg-gradient-to-r from-red-400 to-pink-500",
    },
    {
      title: "Google Zone",
      subtitle: "สำหรับนักเดินทาง",
      image: "🗺️",
      color: "bg-gradient-to-r from-blue-400 to-cyan-500",
    },
    {
      title: "TrueYou X Shop",
      subtitle: "ขายของออนไลน์",
      image: "🛍️",
      color: "bg-gradient-to-r from-green-400 to-emerald-500",
    },
  ];

  return (
    <div className="mx-auto min-h-screen max-w-sm bg-white">
      {/* Header */}
      <div className="bg-[#FE8724] text-white">
        {/* Search Bar */}
        <div className="flex items-center gap-2 bg-white px-4 py-4">
          <Image
            src="/truewallet.png"
            alt="True Wallet Logo"
            width={72}
            height={72}
            className="size-10"
          />
          <div className="flex items-center rounded-lg bg-gray-200 px-2 py-2">
            <Search className="mr-3 h-5 w-5 text-black" />
            <input
              type="text"
              placeholder="ค้นหา"
              className="flex-1 bg-transparent text-black outline-none"
            />
          </div>
          <Bell className="h-5 w-5 text-black" />
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-around px-4 pt-4 pb-4">
          <Link href="/truewallet/transfer">
            <div className="flex w-16 flex-col items-center text-center">
              <div className="mb-1 flex h-8 w-8 items-center justify-center">
                <BanknoteArrowDown className="size-7" />
              </div>
              <span className="text-xs">โอนเงิน</span>
            </div>
          </Link>
          <div className="flex w-16 flex-col items-center text-center">
            <div
              className="mb-1 flex h-8 w-8 items-center justify-center"
              onClick={resetBalance}
            >
              <BanknoteArrowUp className="size-7" />
            </div>
            <span className="text-xs">รับเงิน</span>
          </div>
          <div className="flex w-16 flex-col items-center text-center">
            <div className="mb-1 flex h-8 w-8 items-center justify-center">
              <Scan className="size-7" />
            </div>
            <span className="text-xs">สแกน</span>
          </div>
          <div className="flex w-16 flex-col items-center text-center">
            <div className="mb-1 flex h-8 w-8 items-center justify-center">
              <ScanBarcode className="size-7" />
            </div>
            <span className="text-xs">จ่ายเงิน</span>
          </div>
        </div>
      </div>

      {/* Balance Card */}
      <div className="mx-4 mt-6 rounded-2xl bg-white p-4 shadow-lg">
        <div className="mb-4 flex items-start gap-2">
          <Wallet className="h-5 w-5" />

          <div className="flex grow flex-col">
            วอลเล็ท
            <span className="text-lg font-semibold">
              ฿ {showBalance ? balance.toFixed(2) : "****"}
            </span>
          </div>
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="rounded-full p-2 hover:bg-gray-100"
          >
            {showBalance ? (
              <Eye className="h-5 w-5" />
            ) : (
              <EyeOff className="h-5 w-5" />
            )}
          </button>
        </div>

        <div className="flex justify-between text-sm text-gray-600">
          <span>มันนี่พลัส {">"}</span>
          <div className="flex items-center space-x-4">
            <span className="text-blue-600">ย้ายเงิน {">"}</span>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="mt-6 px-4">
        <div className="grid grid-cols-4 gap-4">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col items-center">
              <div
                className={`mb-2 flex h-12 w-12 items-center justify-center rounded-2xl ${service.color}`}
              >
                {service.icon}
              </div>
              <span className="text-center text-xs text-gray-700">
                {service.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Promotions Section */}
      <div className="mt-8 px-4">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">
            บริการยอดนิยม น่าลองใช้
          </h3>
        </div>

        <div className="flex space-x-4 overflow-x-auto pb-4">
          {promoCards.map((card, index) => (
            <div
              key={index}
              className={`h-24 w-32 flex-shrink-0 rounded-2xl p-4 text-white ${card.color}`}
            >
              <div className="mb-2 text-2xl">{card.image}</div>
              <div className="text-xs font-medium">{card.title}</div>
              <div className="text-xs opacity-90">{card.subtitle}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Promotion Banner */}
      <div className="mx-4 mt-6 mb-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-400 to-pink-500 p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">ประโยชน์เสริม</div>
              <div className="text-xs opacity-90">
                รับส่วนลดเพิ่มเติมได้ที่นี่
              </div>
              <div className="mt-1 text-lg font-bold">฿ 3000</div>
            </div>
            <div className="text-4xl">🎁</div>
          </div>
          <div className="absolute -right-4 -bottom-2 text-6xl opacity-20">
            💰
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed right-0 bottom-0 left-0 border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-sm">
          <div className="flex justify-around py-2">
            <div className="flex flex-col items-center py-2">
              <div className="h-6 w-6 rounded bg-orange-500"></div>
              <span className="mt-1 text-xs text-orange-500">หน้าหลัก</span>
            </div>
            <div className="flex flex-col items-center py-2">
              <div className="h-6 w-6 rounded bg-gray-300"></div>
              <span className="mt-1 text-xs text-gray-500">ประวัติ</span>
            </div>
            <div className="flex flex-col items-center py-2">
              <div className="h-6 w-6 rounded bg-gray-300"></div>
              <span className="mt-1 text-xs text-gray-500">QR</span>
            </div>
            <div className="flex flex-col items-center py-2">
              <div className="h-6 w-6 rounded bg-gray-300"></div>
              <span className="mt-1 text-xs text-gray-500">โปรไฟล์</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

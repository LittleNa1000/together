import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { Button } from "~/components/ui/button";
import "swiper/css";
import "swiper/css/pagination";
import type { Wallet } from "@prisma/client";

interface WalletSectionProps {
  wallets: Wallet[];
  onAddWallet: () => void;
}

export default function WalletSection({ wallets, onAddWallet }: WalletSectionProps) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm animate-in slide-in-from-bottom-2 duration-500">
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
            <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4 transition-all duration-300 hover:bg-gray-100 hover:shadow-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-red-500 to-orange-500 transition-transform duration-300 hover:scale-110">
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
          <div className="flex h-20 items-center justify-center rounded-xl bg-gray-50 p-4 transition-all duration-300 hover:bg-gray-100">
            <Button
              onClick={onAddWallet}
              className="flex items-center gap-2 rounded-full bg-purple-600 px-6 py-2 font-medium text-white hover:bg-purple-700 transition-all duration-300 hover:scale-105"
            >
              <span className="text-lg">+</span>
              ผูกเพิ่ม
            </Button>
          </div>
        </SwiperSlide>
      </Swiper>

      <style jsx global>{`
        .wallet-swiper .swiper-pagination {
          position: static !important;
          margin-top: 16px !important;
        }

        .wallet-swiper .swiper-pagination-bullet {
          width: 8px !important;
          height: 8px !important;
          margin: 0 4px !important;
          transition: all 0.3s ease !important;
        }

        .wallet-swiper .swiper-pagination-bullet:hover {
          transform: scale(1.2) !important;
        }
      `}</style>
    </div>
  );
}

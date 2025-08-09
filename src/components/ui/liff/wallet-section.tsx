import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { Button } from "~/components/ui/button";
import "swiper/css";
import "swiper/css/pagination";
import type { Wallet } from "@prisma/client";
import Image from "next/image";
import { BanknoteArrowDown } from "lucide-react";
import { useLiff } from "~/providers/liff-provider";

interface WalletSectionProps {
  wallets: Wallet[];
  onAddWallet: () => void;
}

export default function WalletSection({
  wallets,
  onAddWallet,
}: WalletSectionProps) {
  const { liff } = useLiff();
  const redirectToTransfer = () => {
    if (!liff) return;
    liff.openWindow({
      url: `${process.env.NEXT_PUBLIC_URL}/truewallet/transfer`,
      external: true,
    });
  };

  return (
    <div className="animate-in slide-in-from-bottom-2 rounded-2xl bg-white p-4 shadow-sm duration-500">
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
              <Image
                alt="TrueMoney Wallet Logo"
                src="/truewallet.png"
                width={72}
                height={72}
                className="h-10 w-auto"
              />
              <div>
                {/* <p className="font-medium text-gray-800">Wallet</p> */}
                <p className="font-medium text-gray-800">{wallet.number}</p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="ml-auto border-orange-300 text-orange-600 hover:bg-orange-50"
                onClick={redirectToTransfer}
              >
                <BanknoteArrowDown className="mr-1 h-4 w-4" />
                โอนเงิน
              </Button>
            </div>
          </SwiperSlide>
        ))}

        <SwiperSlide>
          <div className="flex h-20 items-center justify-center rounded-xl bg-gray-50 p-4 transition-all duration-300 hover:bg-gray-100">
            <Button
              onClick={onAddWallet}
              className="flex h-full w-full items-center gap-2 rounded-full bg-transparent px-6 py-2 font-medium text-black transition-all duration-300 hover:scale-105 hover:bg-transparent"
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

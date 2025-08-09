import { useState } from "react";
import { X } from "lucide-react";

interface RiskAlertBannerProps {
  memberName: string;
  riskCount: number;
  onClose?: () => void;
}

export default function RiskAlertBanner({ memberName, riskCount, onClose }: RiskAlertBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  if (!isVisible) return null;

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm border border-orange-200 overflow-hidden relative animate-in slide-in-from-top-2 duration-300">
      {/* Status color bar on the left */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500"></div>
      
      <div className="flex items-start gap-3 pl-1">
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
          <span className="font-bold">{memberName}</span> มีการโอนเงินที่ผิดปกติ <span className="font-bold">{riskCount} ครั้ง</span> 
          </p>
          <p className="text-xs text-orange-700">
            แนะนำให้ตรวจสอบกิจกรรมและให้คำแนะนำเพิ่มเติม
          </p>
        </div>
        <button 
          onClick={handleClose}
          className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-200 text-orange-600 hover:bg-orange-300 transition-colors flex-shrink-0"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

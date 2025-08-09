import Image from "next/image";
import { Shield } from "lucide-react";
import logo from "public/together.jpg"

interface HeaderProps {
  lineProfile?: {
    pictureUrl?: string;
    displayName?: string;
  };
  onGuidelinesClick: () => void;
}

export default function Header({ lineProfile, onGuidelinesClick }: HeaderProps) {
  return (
    <div className="flex items-center justify-between bg-white p-4 shadow-sm animate-in slide-in-from-top-2 duration-500">
      <div className="flex items-center gap-2">
        {/* <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-green-500 transition-transform duration-300 hover:scale-110">
          <div className="h-6 w-6 rounded-full bg-white opacity-80"></div>
        </div> */}
        <Image src={logo} alt="Together Logo" width={55} height={55} className="object-cover" />
        {/* <span className="text-lg font-bold text-orange-500">TOGETHER</span> */}
      </div>
      
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-3 bg-gradient-to-br from-orange-300 to-orange-400 shadow-sm cursor-pointer rounded-sm">
          <button
            onClick={onGuidelinesClick}
            className="relative p-2 text-white hover:bg-orange-500 rounded-full transition-all duration-300 hover:scale-110"
          >
            <Shield className="h-6 w-6" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          </button>
        </div>
        <div className="flex items-center gap-2">
          {lineProfile?.pictureUrl && (
            <Image
              src={lineProfile.pictureUrl}
              alt="Profile"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full object-cover transition-transform duration-300 hover:scale-110"
            />
          )}
          <span className="text-sm font-medium text-gray-800">
            {lineProfile?.displayName ?? "กำลังโหลด..."}
          </span>
        </div>
      </div>
    </div>
  );
}

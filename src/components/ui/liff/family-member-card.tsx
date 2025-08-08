import Image from "next/image";
import { CheckCircle, AlertTriangle, Shield } from "lucide-react";

interface FamilyMemberCardProps {
  member: {
    id: number;
    name: string;
    balance: string;
    avatar: string;
    hasAlert: boolean;
    riskLevel: string;
  };
  onClick: () => void;
}

export default function FamilyMemberCard({ member, onClick }: FamilyMemberCardProps) {
  const getStatusIcon = () => {
    if (member.hasAlert) {
      return (
        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-100">
          <AlertTriangle className="h-3 w-3 text-orange-600" />
        </div>
      );
    }
    
    if (member.riskLevel === "ความเสี่ยงสูง") {
      return (
        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-100">
          <Shield className="h-3 w-3 text-red-600" />
        </div>
      );
    }
    
    return (
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100">
        <CheckCircle className="h-3 w-3 text-green-600" />
      </div>
    );
  };

  const getRiskLevelColor = () => {
    if (member.riskLevel === "ความเสี่ยงสูง") {
      return "text-red-600";
    }
    return "text-green-600";
  };

  return (
    <div
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-300 to-orange-400 shadow-sm cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
      onClick={onClick}
    >
      {/* Orange background section */}
      <div className="relative p-4 pb-26">
        <div className="flex items-center gap-3">
          <Image
            src={member.avatar}
            alt={member.name}
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover ring-2 ring-white ring-opacity-50 transition-transform duration-300 group-hover:scale-110"
          />
          <span className="font-bold text-white text-sm">
            {member.name}
          </span>
        </div>
      </div>

      {/* White bottom section */}
      <div className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-white p-4">
        <div className="space-y-1">
          <div>
            <p className="text-xs text-gray-600">โอนเงินสูงสุด</p>
            <p className="text-sm font-bold text-gray-800">
              {member.balance}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-medium ${getRiskLevelColor()}`}>
              {member.riskLevel}
            </span>
            <div className="flex items-center gap-2">
              {getStatusIcon()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

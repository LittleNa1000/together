import Image from "next/image";
import {
  CheckCircle,
  AlertTriangle,
  Shield,
  User as UserIcon,
} from "lucide-react";
import type { User } from "@prisma/client";

interface FamilyMemberCardProps {
  member: User;
  onClick: () => void;
}

export default function FamilyMemberCard({
  member,
  onClick,
}: FamilyMemberCardProps) {
  const getRiskLabel = (riskLevel: number) => {
    const riskLevels = {
      0: "ความเสี่ยงต่ำ",
      1: "ความเสี่ยงสูง",
      2: "ความเสี่ยงสูงมาก",
    };
    return riskLevels[riskLevel as keyof typeof riskLevels] || "ไม่ระบุ";
  };

  const getStatusIcon = () => {
    if (member.riskLevel === 1) {
      return (
        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-100">
          <AlertTriangle className="h-3 w-3 text-orange-600" />
        </div>
      );
    }

    if (member.riskLevel > 1) {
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
    if (member.riskLevel > 0) {
      return "text-red-600";
    }
    return "text-green-600";
  };

  return (
    <div
      className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-orange-300 to-orange-400 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
      onClick={onClick}
    >
      {/* Orange background section */}
      <div className="relative p-4 pb-26">
        <div className="flex items-center gap-3">
          {member.pictureUrl ? (
            <Image
              src={member.pictureUrl}
              alt={member.displayName}
              width={40}
              height={40}
              className="ring-opacity-50 h-10 w-10 rounded-full object-cover ring-2 ring-white transition-transform duration-300 group-hover:scale-110"
            />
          ) : (
            <UserIcon className="h-10 w-10 rounded-full bg-white p-2 text-gray-800" />
          )}

          <span className="text-sm font-bold text-white">
            {member.displayName}
          </span>
        </div>
      </div>

      {/* White bottom section */}
      <div className="absolute inset-x-0 bottom-0 bg-white p-4">
        <div className="space-y-1">
          <div>
            <p className="text-xs text-gray-600">โอนเงินสูงสุด</p>
            <p className="text-sm font-bold text-gray-800">
              {member.limit > 0 ? `${member.limit} ฿` : "ไม่มี"}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-medium ${getRiskLevelColor()}`}>
              {getRiskLabel(member.riskLevel)}
            </span>
            <div className="flex items-center gap-2">{getStatusIcon()}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Users, ChevronRight } from "lucide-react";
import FamilyMemberCard from "./family-member-card";
import type { User } from "@prisma/client";

interface FamilySectionProps {
  groupName?: string;
  memberCount?: number;
  familyMembers: User[];
  onMemberClick?: (member: User) => void;
  onSettingsClick?: () => void;
  isLoaded: boolean; // Optional prop to indicate if data is loaded
}

export default function FamilySection({
  groupName,
  memberCount,
  familyMembers,
  onMemberClick,
  onSettingsClick,
  isLoaded,
}: FamilySectionProps) {
  if (!isLoaded) {
    return (
      <div className="animate-in slide-in-from-bottom-2 rounded-2xl bg-white p-4 shadow-sm delay-200 duration-500">
        <p className="animate-pulse text-center text-gray-500">รอสักครู่...</p>
      </div>
    );
  }

  if (isLoaded && familyMembers.length === 0) {
    return (
      <div className="animate-in slide-in-from-bottom-2 rounded-2xl bg-white p-4 shadow-sm delay-200 duration-500">
        <p className="text-center text-gray-500">คุณยังไม่อยู่ในกลุ่ม</p>
        <p className="text-center text-gray-500">
          ดึง Together เข้ากลุ่มไลน์ และเริ่มใช้งานเลย!
        </p>
      </div>
    );
  }

  return (
    <div className="animate-in slide-in-from-bottom-2 rounded-2xl bg-white p-4 shadow-sm delay-200 duration-500">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm bg-gradient-to-br from-orange-300 to-orange-400 shadow-sm">
            <Users className="h-4 w-4 text-white" />
          </div>
          <h2 className="text-lg font-semibold text-gray-800">{groupName}</h2>
        </div>
        <div
          className="flex cursor-pointer items-center gap-2 transition-all duration-300 hover:gap-3"
          onClick={onSettingsClick}
        >
          <span className="text-sm text-gray-600">{memberCount} คน</span>
          <ChevronRight className="h-4 w-4 text-gray-400 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {familyMembers.map((member, index) => (
          <div
            key={member.userId}
            className="animate-in slide-in-from-bottom-2 duration-500"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <FamilyMemberCard
              member={member}
              onClick={() => onMemberClick && onMemberClick(member)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

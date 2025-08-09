import { Users, ChevronRight } from "lucide-react";
import FamilyMemberCard from "./family-member-card";

interface FamilyMember {
  id: number;
  name: string;
  balance: string;
  avatar: string;
  hasAlert: boolean;
  riskLevel: string;
}

interface FamilySectionProps {
  groupName?: string;
  memberCount?: number;
  familyMembers: FamilyMember[];
  onMemberClick: (member: FamilyMember) => void;
  onSettingsClick: () => void;
}

export default function FamilySection({ 
  groupName = "ครอบครัวตัวป่วน", 
  memberCount = 5, 
  familyMembers, 
  onMemberClick, 
  onSettingsClick 
}: FamilySectionProps) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm animate-in slide-in-from-bottom-2 duration-500 delay-200">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-sm bg-gradient-to-br from-orange-300 to-orange-400 shadow-sm cursor-pointer">
            <Users className="h-4 w-4 text-white" />
          </div>
          <h2 className="text-lg font-semibold text-gray-800">
            {groupName}
          </h2>
        </div>
        <div 
          className="flex items-center gap-2 cursor-pointer transition-all duration-300 hover:gap-3" 
          onClick={onSettingsClick}
        >
          <span className="text-sm text-gray-600">{memberCount} คน</span>
          <ChevronRight className="h-4 w-4 text-gray-400 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {familyMembers.map((member, index) => (
          <div
            key={member.id}
            className="animate-in slide-in-from-bottom-2 duration-500"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <FamilyMemberCard
              member={member}
              onClick={() => onMemberClick(member)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

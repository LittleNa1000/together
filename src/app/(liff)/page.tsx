"use client";

import { useState, useEffect, use, useMemo } from "react";
import type { Group, User, Wallet } from "@prisma/client";
import { useLiff } from "~/providers/liff-provider";
import findWalletsByUserId from "~/server/actions/findWalletsByUserId";
import joinOrCreateGroup from "~/server/actions/joinOrCreateGroup";
import findGroupById from "~/server/actions/findGroupById";
import findUsersByGroupId from "~/server/actions/findUsersByGroupId";
import MemberEditModal from "~/components/ui/liff/settings/member-edit-modal";
import FamilySettingsModal from "~/components/ui/liff/settings/family";
import GuidelinesModal from "~/components/ui/liff/guidelines-modal";
import RiskAlertBanner from "~/components/ui/liff/risk-alert-banner";
import Header from "~/components/ui/liff/header";
import WalletSection from "~/components/ui/liff/wallet-section";
import FamilySection from "~/components/ui/liff/family-section";
import { inviteBubble } from "~/flex-messages/invite";
import updateMember from "~/server/actions/updateMember";

export default function HomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [group, setGroup] = useState<Group | null>(null);
  const { liff, lineProfile, user, updateUser } = useLiff();
  const values = use(searchParams);
  function resolve(key: string) {
    const value = values[key];
    return Array.isArray(value) ? value[0] : value;
  }

  // Modal states
  const [memberModalOpen, setMemberModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<User | null>(null);
  const [familyMembers, setFamilyMembers] = useState<User[]>([]);
  const [familyModalOpen, setFamilyModalOpen] = useState(false);
  const [showGuidelines, setShowGuidelines] = useState(false);
  const [showRiskBanner, setShowRiskBanner] = useState(true);
  const riskMember = useMemo(() => {
    if (!familyMembers.length) return null;
    return familyMembers.reduce((max, member) =>
      (member.riskLevel ?? 0) > (max.riskLevel ?? 0) ? member : max,
    );
  }, [familyMembers]);

  // Group management
  useEffect(() => {
    const joinGroup = async (userData: User, groupId: string) => {
      try {
        const { updatedGroup, updatedUser } = await joinOrCreateGroup(
          userData,
          groupId,
        );
        setGroup(updatedGroup);
        updateUser(updatedUser);
      } catch (error) {
        console.error("Error join or create group:", error);
      }
    };
    const groupId = resolve("groupId");
    if (!(user && groupId && user.groupId !== groupId)) return;
    void joinGroup(user, groupId);
  }, [user, updateUser]);

  // Fetch wallets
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

  // Fetch group and family members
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
        setFamilyMembers(users);
      } catch (error) {
        console.error("Error fetching family members:", error);
      }
    };
    // TODO: combine these two into a single action
    if (user?.groupId) {
      void fetchGroup(user.groupId);
      void fetchFamilyMembers(user.groupId);
    }
  }, [user]);

  const redirectToTrueWallet = () => {
    liff?.openWindow({
      url: `${process.env.NEXT_PUBLIC_URL}/truewallet/bind?userId=${lineProfile?.userId}&name=${encodeURIComponent(lineProfile?.displayName ?? "")}`,
      external: true,
    });
  };

  const handleMemberClick = (member: (typeof familyMembers)[0]) => {
    setSelectedMember(member);
    setMemberModalOpen(true);
  };

  const inviteToGroup = () => {
    if (!group) return;
    void liff?.shareTargetPicker([
      {
        type: "flex",
        contents: inviteBubble(group.groupName, group.groupId),
        altText: `เชิญสมาชิกเข้ากลุ่ม ${group.groupName} ของเรา!`,
      },
    ]);
  };

  const handleFamilySettingsClick = () => {
    setFamilyModalOpen(true);
  };

  const handleGuidelinesClick = () => {
    setShowGuidelines(true);
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_rgba(255,255,255,1)_0%,_rgba(249,225,219,1)_80%,_rgba(244,127,40,1)_95%,_rgba(219,62,27,1)_100%)]">
      {/* Modals */}
      <MemberEditModal
        open={memberModalOpen}
        onClose={() => setMemberModalOpen(false)}
        member={selectedMember}
        onRemove={async () => {
          if (!selectedMember || !user) return;
          await updateMember(
            selectedMember,
            { limit: 0, role: "member", groupId: null },
            user,
          );
          setFamilyMembers((prev) =>
            prev.filter((m) => m.userId !== selectedMember.userId),
          );
          setMemberModalOpen(false);
        }}
        onUpdate={(member) => {
          setFamilyMembers((prev) =>
            prev.map((m) => (m.userId === member.userId ? member : m)),
          );
          setMemberModalOpen(false);
        }}
        user={user}
      />
      <FamilySettingsModal
        open={familyModalOpen}
        onClose={() => setFamilyModalOpen(false)}
        onClickShare={inviteToGroup}
        group={group}
        user={user}
        onUpdate={(updatedGroup) => {
          setGroup(updatedGroup);
          setFamilyModalOpen(false);
        }}
      />
      <GuidelinesModal
        open={showGuidelines}
        onClose={() => setShowGuidelines(false)}
      />

      {/* Header */}
      <Header
        lineProfile={
          lineProfile
            ? {
                pictureUrl: lineProfile.pictureUrl,
                displayName: lineProfile.displayName,
              }
            : undefined
        }
        onGuidelinesClick={handleGuidelinesClick}
      />

      <div className="space-y-4 p-4">
        {/* Wallet Section */}
        <WalletSection wallets={wallets} onAddWallet={redirectToTrueWallet} />

        {/* Risk Alert Banner */}
        {showRiskBanner && riskMember && riskMember.riskLevel > 0 && (
          <RiskAlertBanner
            memberName={riskMember.displayName}
            riskCount={riskMember.riskLevel}
            onClose={() => setShowRiskBanner(false)}
          />
        )}

        {/* Family Section */}
        <FamilySection
          groupName={group?.groupName}
          memberCount={familyMembers.length}
          familyMembers={familyMembers}
          onMemberClick={
            user?.role !== "member" ? handleMemberClick : undefined
          }
          onSettingsClick={
            user?.role !== "member" ? handleFamilySettingsClick : undefined
          }
        />
      </div>
    </div>
  );
}

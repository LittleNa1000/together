import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { useEffect, useState } from "react";
import { Share, X } from "lucide-react";
import type { Group, User } from "@prisma/client";
import updateGroup from "~/server/actions/updateGroup";

interface FamilySettingsModalProps {
  open: boolean;
  onClose: () => void;
  onClickShare: () => void;
  group: Group | null;
  user: User | null;
  onUpdate: (group: Group) => void;
}

const cooldownOptions = [
  { label: "10 นาที", value: 10 },
  { label: "30 นาที", value: 30 },
  { label: "1 ชั่วโมง", value: 60 },
];

export default function FamilySettingsModal({
  open,
  onClose,
  onClickShare,
  group,
  user,
  onUpdate,
}: FamilySettingsModalProps) {
  const [cooldown, setCooldown] = useState(group?.holdDuration);
  const [showInfo, setShowInfo] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async () => {
    console.log("cooldown:", cooldown);

    if (!group || !user) return;
    setIsSubmitting(true);
    const updatedGroup = await updateGroup(
      group,
      { holdDuration: cooldown },
      user,
    );
    onUpdate(updatedGroup);
    setIsSubmitting(false);
  };

  useEffect(() => {
    if (group) {
      setCooldown(group.holdDuration);
    }
  }, [group]);

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="fixed max-h-[90vh] overflow-y-auto rounded-t-2xl border-0 p-0">
          <div className="relative rounded-t-2xl bg-white p-6">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-100 flex h-8 w-8 items-center justify-center rounded-full bg-red-500 transition-colors hover:bg-red-600"
            >
              <X className="h-4 w-4 text-white" />
            </button>
            <DialogHeader className="pr-8 pb-4">
              <DialogTitle className="flex items-center gap-2">
                <span className="text-2xl">⚙️</span>
                <span className="text-lg font-bold">แก้ไขข้อมูลครอบครัว</span>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div>
                <div className="mb-1 font-bold text-gray-800">
                  ข้อมูลครอบครัว
                </div>
                <input
                  className="mb-4 w-full rounded-xl border-2 border-gray-200 p-4 text-lg focus:border-orange-400 focus:outline-none"
                  value={group?.groupName ?? "ครอบครัวของฉัน"}
                  readOnly
                  disabled
                />
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="font-semibold text-gray-800">
                    ระยะเวลาการปิดการใช้ การโอนเงิน
                  </span>
                  <button
                    onClick={() => setShowInfo(true)}
                    className="text-lg text-gray-400 hover:text-gray-600"
                  >
                    🛈
                  </button>
                </div>
                <select
                  className="w-full appearance-none rounded-xl border-2 border-gray-200 bg-white p-4 focus:border-orange-400 focus:outline-none"
                  value={cooldown}
                  onChange={(e) => setCooldown(parseInt(e.target.value))}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: "right 0.75rem center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "1.5em 1.5em",
                    paddingRight: "2.5rem",
                  }}
                >
                  {cooldownOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">📤</span>
                    <span className="font-semibold text-gray-800">
                      เพิ่มสมาชิก
                    </span>
                  </div>
                  <Button
                    onClick={onClickShare}
                    type="button"
                    className="flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2 text-white hover:bg-orange-600"
                  >
                    <Share className="h-4 w-4" />
                    share
                  </Button>
                </div>
              </div>
            </div>
            <DialogFooter className="pt-6">
              <Button
                className="h-14 w-full rounded-xl bg-blue-600 text-lg font-medium text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500"
                onClick={onSubmit}
                disabled={isSubmitting}
              >
                บันทึก
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>

      {/* Info Popup */}
      <Dialog open={showInfo} onOpenChange={setShowInfo}>
        <DialogContent className="max-w-sm" showCloseButton={false}>
          <DialogHeader>
            <DialogTitle className="text-center">
              การป้องกันการโอนเงินของกลุ่ม
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-sm leading-relaxed text-gray-600">
              เมื่อมีการโอนเงินที่ผิดกฏ หรือมีความเสี่ยงในการถูกโกง
              ระบบจะทำการบล็อกไม่ให้โอนเงินตามเวลาที่กำหนด จนกว่าจะมีผู้ดูแลกด
              approve ผ่านทาง line
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setShowInfo(false)} className="w-full">
              ปิด
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

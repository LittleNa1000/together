import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { User } from "@prisma/client";
import updateMember from "~/server/actions/updateMember";

interface MemberEditModalProps {
  open: boolean;
  onClose: () => void;
  member: User | null;
  onRemove?: (id: string) => void;
  onUpdate: (member: User) => void;
  user: User | null;
}

const roles = [
  { label: "สมาชิก", value: "member" },
  { label: "ผู้ดูแล", value: "admin" },
  { label: "เจ้าของ", value: "owner" },
];
const limitQuickOptions = [
  { label: "5000", value: 5000 },
  { label: "10000", value: 10000 },
  { label: "50000", value: 50000 },
  { label: "ไม่มี", value: 0 },
];

export default function MemberEditModal({
  open,
  onClose,
  member,
  onRemove,
  user,
  onUpdate,
}: MemberEditModalProps) {
  const [limit, setLimit] = useState(member?.limit);
  const [role, setRole] = useState(member?.role);
  const [showInfo, setShowInfo] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async () => {
    if (!member || !user) return;
    setIsSubmitting(true);
    if (limit && limit > 0 && limit < 2000) {
      setError("การตั้ง Limit ขั้นต่ำคือ 2000 บาท");
      setIsSubmitting(false);
      return;
    }
    const updatedMember = await updateMember(member, { limit, role }, user);
    onUpdate(updatedMember);
    setIsSubmitting(false);
  };

  useEffect(() => {
    if (member) {
      setLimit(member.limit);
      setRole(member.role);
    }
  }, [member]);

  if (!member) return null;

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
                <span className="text-2xl">👪</span>
                <span className="text-lg font-bold">แก้ไขข้อมูลสมาชิก</span>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div>
                <div className="mb-1 font-bold text-gray-800">ข้อมูลสมาชิก</div>
                <input
                  className="mb-4 w-full rounded-xl border-2 border-gray-200 p-4 text-lg focus:border-orange-400 focus:outline-none"
                  value={member.displayName}
                  readOnly
                  disabled
                />
              </div>

              <div>
                <div className="mb-1 font-bold text-gray-800">
                  การโอนเงินสูงสุดต่อครั้ง
                </div>
                <input
                  className="mb-2 w-full rounded-xl border-2 border-gray-200 p-4 text-lg focus:border-orange-400 focus:outline-none"
                  value={limit}
                  onChange={(e) => setLimit(parseFloat(e.target.value))}
                />
                {error && <p className="mb-4 text-sm text-red-500">{error}</p>}
                <div className="mb-4 flex gap-2">
                  {limitQuickOptions.map((val) => (
                    <Button
                      key={val.value}
                      type="button"
                      className={`h-12 rounded-xl border-2 ${
                        limit === val.value
                          ? "border-gray-800 bg-gray-800 text-white"
                          : "border-gray-200 bg-white text-gray-800 hover:border-gray-300"
                      }`}
                      onClick={() => setLimit(val.value)}
                    >
                      {val.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="font-semibold text-gray-800">
                    สิทธิการใช้งาน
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
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: "right 0.75rem center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "1.5em 1.5em",
                    paddingRight: "2.5rem",
                  }}
                >
                  {roles.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <DialogFooter className="flex-col pt-6">
              <Button
                onClick={onSubmit}
                disabled={isSubmitting}
                className="h-14 w-full rounded-xl bg-blue-600 text-lg font-medium text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500"
              >
                บันทึก
              </Button>
              <Button
                type="button"
                variant="link"
                className="h-14 w-full rounded-xl text-lg font-medium text-red-600"
                onClick={() => onRemove && onRemove(member.userId)}
              >
                ลบสมาชิกออกจากกลุ่ม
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
              การเข้าถึงการใช้งานของสมาชิกแต่ละคน
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <div className="mb-2 font-bold text-gray-800">สมาชิก</div>
              <ul className="list-inside list-disc space-y-1 text-sm text-gray-600">
                <li>เข้าถึงการป้องกัน</li>
              </ul>
            </div>
            <div>
              <div className="mb-2 font-bold text-gray-800">ผู้ดูแล</div>
              <ul className="list-inside list-disc space-y-1 text-sm text-gray-600">
                <li>ปรับระยะเวลาการป้องกันการโอนเงินของกลุ่ม</li>
                <li>แก้ไขสิทธิของสมาชิก</li>
                <li>เพิ่ม / ลบ สมาชิก</li>
                <li>กดยืนยันการโอนเงินให้สมาชิก</li>
              </ul>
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

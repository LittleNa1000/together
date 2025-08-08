import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { useState } from "react";
import { X } from "lucide-react";

interface MemberEditModalProps {
  open: boolean;
  onClose: () => void;
  member: {
    id: number;
    name: string;
    balance: string;
    avatar: string;
  } | null;
  onRemove?: (id: number) => void;
}

export default function MemberEditModal({ open, onClose, member, onRemove }: MemberEditModalProps) {
  const [limit, setLimit] = useState("10000");
  const [role, setRole] = useState("สมาชิก");
  const [showInfo, setShowInfo] = useState(false);

  if (!member) return null;

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="fixed max-h-[90vh] overflow-y-auto rounded-t-2xl border-0 p-0">
          <div className="bg-white rounded-t-2xl p-6 relative">
            <button
              onClick={onClose}
              className="z-100 absolute top-4 right-4 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              <X className="h-4 w-4 text-white" />
            </button>
            <DialogHeader className="pb-4 pr-8">
              <DialogTitle className="flex items-center gap-2">
                <span className="text-2xl">👪</span>
                <span className="text-lg font-bold">แก้ไขข้อมูลสมาชิก</span>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div>
                <div className="font-bold text-gray-800 mb-1">ข้อมูลสมาชิก</div>
                <input
                  className="w-full rounded-xl border-2 border-gray-200 p-4 mb-4 text-lg focus:border-orange-400 focus:outline-none"
                  value={member.name}

                />
              </div>
              
              <div>
                <div className="font-bold text-gray-800 mb-1">การโอนเงินสูงสุดต่อครั้ง</div>
                <input
                  className="w-full rounded-xl border-2 border-gray-200 p-4 mb-4 text-lg focus:border-orange-400 focus:outline-none"
                  value={limit}
                  onChange={e => setLimit(e.target.value)}
                />
                <div className="flex gap-2 mb-4">
                  {["5000", "10000", "50000", "ไม่มี"].map(val => (
                    <Button
                      key={val}
                      type="button"
                      className={`h-12 rounded-xl border-2 ${
                        limit === val 
                          ? "bg-gray-800 text-white border-gray-800" 
                          : "bg-white text-gray-800 border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setLimit(val)}
                    >
                      {val}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-semibold text-gray-800">สิทธิการใช้งาน</span>
                  <button
                    onClick={() => setShowInfo(true)}
                    className="text-gray-400 hover:text-gray-600 text-lg"
                  >
                    🛈
                  </button>
                </div>
                <select
                  className="w-full rounded-xl border-2 border-gray-200 p-4 bg-white focus:border-orange-400 focus:outline-none appearance-none"
                  value={role}
                  onChange={e => setRole(e.target.value)}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: 'right 0.75rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1.5em 1.5em',
                    paddingRight: '2.5rem'
                  }}
                >
                  <option>สมาชิก</option>
                  <option>ผู้ดูแล</option>
                </select>
              </div>

              <div className="border-t pt-6 text-center">
                <div className="font-semibold text-red-600 mb-4">ลบสมาชิกออกจากกระเป๋า</div>
                <Button
                  type="button"
                  className="w-full bg-red-500 text-white h-14 rounded-xl text-lg font-medium hover:bg-red-600"
                  onClick={() => onRemove && onRemove(member.id)}
                >
                  ลบสมาชิก
                </Button>
              </div>
            </div>
            <DialogFooter className="pt-6">
              <Button className="w-full bg-blue-600 text-white h-14 rounded-xl text-lg font-medium hover:bg-blue-700">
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
            <DialogTitle className="text-center">การเข้าถึงการใช้งานของสมาชิกแต่ละคน</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <div className="font-bold text-gray-800 mb-2">สมาชิก</div>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                <li>เข้าถึงการป้องกัน</li>
              </ul>
            </div>
            <div>
              <div className="font-bold text-gray-800 mb-2">ผู้ดูแล</div>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                <li>ปรับระยะเวลาการป้องกันการโอนเงินของกลุ่ม</li>
                <li>แก้ไขสิทธิของสมาชิก</li>
                <li>เพิ่ม / ลบ สมาชิก</li>
                <li>กดยืนยันการโอนเงินให้สมาชิก</li>
              </ul>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setShowInfo(false)} className="w-full">ปิด</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

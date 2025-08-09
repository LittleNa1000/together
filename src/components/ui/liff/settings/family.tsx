import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { useState } from "react";
import { Share, X } from "lucide-react";

interface FamilySettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function FamilySettingsModal({ open, onClose }: FamilySettingsModalProps) {
  const [cooldown, setCooldown] = useState("10 นาที");
  const [showInfo, setShowInfo] = useState(false);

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
                <span className="text-2xl">⚙️</span>
                <span className="text-lg font-bold">แก้ไขข้อมูลครอบครัว</span>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div>
                <div className="font-bold text-gray-800 mb-1">ข้อมูลครอบครัว</div>
                <input
                  className="w-full rounded-xl border-2 border-gray-200 p-4 mb-4 text-lg focus:border-orange-400 focus:outline-none"
                  value={"ครอบครัวของฉัน"}
                />
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-semibold text-gray-800">ระยะเวลาการปิดการใช้ การโอนเงิน</span>
                  <button
                    onClick={() => setShowInfo(true)}
                    className="text-gray-400 hover:text-gray-600 text-lg"
                  >
                    🛈
                  </button>
                </div>
                <select
                  className="w-full rounded-xl border-2 border-gray-200 p-4 bg-white focus:border-orange-400 focus:outline-none appearance-none"
                  value={cooldown}
                  onChange={e => setCooldown(e.target.value)}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: 'right 0.75rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1.5em 1.5em',
                    paddingRight: '2.5rem'
                  }}
                >
                  <option>10 นาที</option>
                  <option>30 นาที</option>
                  <option>1 ชั่วโมง</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">📤</span>
                    <span className="font-semibold text-gray-800">เพิ่มสมาชิก</span>
                  </div>
                  <Button type="button" className="bg-orange-500 text-white px-4 py-2 rounded-xl hover:bg-orange-600 flex items-center gap-2">
                    <Share className="h-4 w-4" />
                    share
                  </Button>
                </div>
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
            <DialogTitle className="text-center">การป้องกันการโอนเงินของกลุ่ม</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-sm text-gray-600 leading-relaxed">
              เมื่อมีการโอนเงินที่ผิดกฏ หรือมีความเสี่ยงในการถูกโกง ระบบจะทำการบล็อกไม่ให้โอนเงินตามเวลาที่กำหนด จนกว่าจะมีผู้ดูแลกด approve ผ่านทาง line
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

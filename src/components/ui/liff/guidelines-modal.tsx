import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { X } from "lucide-react";

interface GuidelinesModalProps {
  open: boolean;
  onClose: () => void;
}

export default function GuidelinesModal({ open, onClose }: GuidelinesModalProps) {
  return (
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
            <DialogTitle className="text-xl font-bold text-gray-800">
              การจัดการความปลอดภัยครอบครัว
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-gray-800 mb-3">สัญญาณเตือนการโกง</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>ขอโอนเงินด่วนโดยไม่มีเหตุผลชัดเจน</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>อ้างเป็นเจ้าหน้าที่ธนาคารขอข้อมูล</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>ลิงก์ปลอมที่ดูคล้ายเว็บไซต์จริง</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>การซื้อของออนไลน์ราคาถูกผิดปกติ</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-3">วิธีป้องกัน</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>ตรวจสอบข้อมูลก่อนโอนเงินทุกครั้ง</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>ไม่แชร์รหัส OTP หรือพินกับใคร</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>ใช้แอปธนาคารอย่างเป็นทางการเท่านั้น</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>สอบถามธนาคารโดยตรงหากสงสัย</span>
                </li>
              </ul>
            </div>

            <div className="bg-red-50 rounded-xl p-4">
              <h3 className="font-bold text-red-600 mb-2">หากถูกโกงแล้ว</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-red-500">📞</span>
                  <span className="text-gray-700">โทรด่วน: <span className="font-bold">1333</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-500">🏦</span>
                  <span className="text-gray-700">หรือแจ้งธนาคารทันที</span>
                </div>
              </div>
            </div>
          </div>
          
          <DialogFooter className="pt-6">
            <Button onClick={onClose} className="w-full bg-blue-600 text-white h-14 rounded-xl text-lg font-medium hover:bg-blue-700">
              ปิด
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}

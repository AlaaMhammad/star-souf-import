import { AlertTriangle, Trash2 } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({ isOpen, onConfirm, onCancel }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" dir="rtl">
      <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border-2 border-red-500/30 rounded-3xl max-w-sm w-full p-8 animate-scale-in shadow-2xl">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-full p-4 shadow-xl">
            <AlertTriangle className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-white text-2xl font-bold text-center mb-3">تحذير: حذف الحساب</h2>

        {/* Message */}
        <p className="text-white/70 text-center mb-6 leading-relaxed">
          هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وبطاقاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
        </p>

        {/* Warning Box */}
        <div className="bg-red-500/20 border border-red-500/30 rounded-2xl p-4 mb-6 backdrop-blur-sm">
          <div className="flex items-center justify-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <p className="text-sm text-red-400 font-medium">
              هذا الإجراء لا يمكن التراجع عنه
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-white/10 hover:bg-white/20 text-white rounded-2xl py-3 transition-all border-2 border-white/20 font-medium"
          >
            إلغاء
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-2xl py-3 transition-all flex items-center justify-center gap-2 font-bold shadow-lg hover:shadow-red-500/50"
          >
            <Trash2 className="w-4 h-4" />
            <span>حذف الحساب</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}

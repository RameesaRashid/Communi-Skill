import { Info, CheckCircle, X, CreditCard } from "lucide-react";

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onOpenBuyModal: () => void; // NEW: Added this prop
  courseTitle: string;
  userCredits: number;
}

const EnrollmentConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  onOpenBuyModal, // Destructure the new prop
  courseTitle,
  userCredits,
}: EnrollmentModalProps) => {
  if (!isOpen) return null;

  const canAfford = userCredits >= 1;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Glassmorphism Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Card */}
      <div className="relative bg-white w-full max-w-md rounded-[32px] p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="text-center">
          <div
            className={`w-16 h-16 ${
              canAfford ? "bg-teal-50" : "bg-amber-50"
            } rounded-2xl flex items-center justify-center mx-auto mb-6`}
          >
            {canAfford ? (
              <CheckCircle className="text-teal-600" size={32} />
            ) : (
              <Info className="text-amber-600" size={32} />
            )}
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            {canAfford ? "Enrollment Request" : "Low Balance"}
          </h2>

          <p className="text-slate-500 mb-6 leading-relaxed text-sm">
            {canAfford ? (
              <>
                You are about to enroll in{" "}
                <span className="font-semibold text-slate-800">
                  "{courseTitle}"
                </span>
                . This will deduct{" "}
                <span className="font-bold text-teal-600">1 Credit</span>.
              </>
            ) : (
              <>
                You need{" "}
                <span className="font-bold text-slate-800">1 Credit</span> to
                enroll in this course, but you're currently out.
              </>
            )}
          </p>

          <div className="bg-slate-50 rounded-2xl p-4 mb-8 flex justify-between items-center">
            <span className="text-sm font-medium text-slate-500">
              Your Current Balance:
            </span>
            <span
              className={`text-lg font-bold ${
                canAfford ? "text-slate-800" : "text-amber-600"
              }`}
            >
              {userCredits} Credits
            </span>
          </div>

          {canAfford ? (
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-6 py-3.5 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-all text-sm"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-teal-200 text-sm"
              >
                Confirm & Pay
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <button
                onClick={onOpenBuyModal}
                className="w-full bg-slate-900 hover:bg-teal-600 text-white py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
              >
                <CreditCard size={18} />
                Get More Credits
              </button>
              <button
                onClick={onClose}
                className="w-full text-slate-400 py-2 text-xs font-bold uppercase tracking-widest hover:text-slate-600 transition-colors"
              >
                Maybe Later
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnrollmentConfirmModal;

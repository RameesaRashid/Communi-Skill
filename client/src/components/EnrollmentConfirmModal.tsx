import { Info, CheckCircle, X } from "lucide-react";

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  courseTitle: string;
  userCredits: number;
}

const EnrollmentConfirmModal = ({ isOpen, onClose, onConfirm, courseTitle, userCredits }: EnrollmentModalProps) => {
  if (!isOpen) return null;

  const canAfford = userCredits >= 1;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Glassmorphism Backdrop */}
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Modal Card */}
      <div className="relative bg-white w-full max-w-md rounded-[32px] p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors">
          <X size={20} />
        </button>

        <div className="text-center">
          <div className={`w-16 h-16 ${canAfford ? 'bg-blue-50' : 'bg-red-50'} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
            {canAfford ? (
              <CheckCircle className="text-blue-600" size={32} />
            ) : (
              <Info className="text-red-600" size={32} />
            )}
          </div>
          
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Enrollment Request</h2>
          <p className="text-slate-500 mb-6 leading-relaxed">
            You are about to enroll in <span className="font-semibold text-slate-800">"{courseTitle}"</span>. 
            This will deduct <span className="font-bold text-teal-600">1 Credit</span> from your balance.
          </p>

          <div className="bg-slate-50 rounded-2xl p-4 mb-8 flex justify-between items-center">
            <span className="text-sm font-medium text-slate-500">Your Current Balance:</span>
            <span className="text-lg font-bold text-slate-800">{userCredits} Credits</span>
          </div>

          {canAfford ? (
            <div className="flex gap-3">
              <button 
                onClick={onClose}
                className="flex-1 px-6 py-3.5 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={onConfirm}
                className="flex-1 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-blue-200"
              >
                Confirm & Pay
              </button>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-red-500 text-sm font-medium mb-4 italic">Not enough credits. Try teaching a skill first!</p>
              <button 
                onClick={onClose}
                className="w-full bg-slate-800 text-white py-4 rounded-xl font-bold"
              >
                Back to Explore
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnrollmentConfirmModal;
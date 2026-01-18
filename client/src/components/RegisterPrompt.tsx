import { LogIn, UserPlus, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const RegisterPromptModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const navigate = useNavigate();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-md rounded-[22px] p-10 shadow-2xl animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-slate-600">
          <X size={24} />
        </button>

        <div className="text-center">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <UserPlus className="text-teal-600" size={36} />
          </div>
          
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Join CommuniSkill</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            You need an account to enroll in courses and trade your skills with others. It only takes a minute!
          </p>

          <div className="space-y-3">
            <button 
              onClick={() => navigate('/signup')}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
            >
              <UserPlus size={20} /> Create Free Account
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="w-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
            >
              <LogIn size={20} /> Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPromptModal;
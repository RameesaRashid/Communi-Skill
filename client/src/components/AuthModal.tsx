import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, LogIn, X, Sparkles } from 'lucide-react';

export const AuthModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-md rounded-[32px] p-8 shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute right-6 top-6 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col items-center text-center space-y-6">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
            <Sparkles size={32} fill="currentColor" className="opacity-20" />
            <Sparkles size={32} className="absolute" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-extrabold text-slate-900">Ready to start?</h3>
            <p className="text-slate-500 font-medium">
              Join CommuniSkill today to enroll in this course and claim your <span className="text-blue-600 font-bold">5 free credits</span>.
            </p>
          </div>

          <div className="w-full space-y-3">
            <button
              onClick={() => navigate('/signup')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
            >
              <UserPlus size={20} /> Create Free Account
            </button>
            
            <button
              onClick={() => navigate('/login')}
              className="w-full bg-slate-50 hover:bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
            >
              <LogIn size={20} /> I already have an account
            </button>
          </div>

          <p className="text-xs text-slate-400">
            Takes less than 30 seconds to join.
          </p>
        </div>
      </div>
    </div>
  );
};
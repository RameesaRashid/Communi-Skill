import React, { useState } from 'react';
import { X, Sparkles, Zap, Trophy } from 'lucide-react';
import api from '../api/axiosInstance';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const BUNDLES = [
  { id: 'starter', name: 'Starter', credits: 3, price: 5, icon: <Zap className="text-blue-500" /> },
  { id: 'booster', name: 'Skill Booster', credits: 10, price: 15, icon: <Sparkles className="text-teal-500" />, popular: true },
  { id: 'pro', name: 'Mastery', credits: 25, price: 30, icon: <Trophy className="text-amber-500" /> },
];

const BuyCreditsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [loading, setLoading] = useState<string | null>(null);
  const { refreshUser } = useAuth();

  const handlePurchase = async (bundle: typeof BUNDLES[0]) => {
    setLoading(bundle.id);
    try {
      await api.post('/auth/purchase-credits', {
        amount: bundle.credits,
        price: bundle.price,
        bundleName: bundle.name
      });
      
      toast.success(`Successfully added ${bundle.credits} credits!`, {
        icon: '💳',
        style: { background: '#0f172a', color: '#fff' }
      });
      
      await refreshUser();
      onClose();
    } catch (err) {
      toast.error("Transaction failed");
    } finally {
      setLoading(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Top up Credits</h2>
            <p className="text-slate-500 text-sm font-medium">Get instant access to any course</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors">
            <X size={24} className="text-slate-400" />
          </button>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {BUNDLES.map((bundle) => (
            <div key={bundle.id} className={`relative p-6 rounded-3xl border-2 transition-all ${bundle.popular ? 'border-teal-500 bg-teal-50/30' : 'border-slate-100 bg-white'}`}>
              {bundle.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">Most Popular</span>}
              <div className="mb-4">{bundle.icon}</div>
              <h3 className="font-bold text-slate-900">{bundle.name}</h3>
              <div className="flex items-baseline gap-1 my-2">
                <span className="text-3xl font-black text-slate-900">{bundle.credits}</span>
                <span className="text-slate-400 font-bold text-xs uppercase">Credits</span>
              </div>
              <p className="text-slate-500 font-bold mb-6">${bundle.price}.00</p>
              <button 
                onClick={() => handlePurchase(bundle)}
                disabled={!!loading}
                className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-teal-600 transition-colors flex items-center justify-center gap-2"
              >
                {loading === bundle.id ? 'Processing...' : 'Buy Now'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BuyCreditsModal;
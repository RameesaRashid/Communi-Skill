import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import { ArrowUpRight, ArrowDownLeft, History, Coins } from "lucide-react";
import BuyCreditsModal from "../components/BuyCreditsModal";

interface ITransaction {
  _id: string;
  amount: number;
  type: "earn" | "spend" | "bonus";
  description: string;
  createdAt: string;
}

const CreditHistory = () => {
  const [history, setHistory] = useState<ITransaction[]>([]);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get("/auth/transactions");
        setHistory(res.data);
      } catch (err: any) {
        console.error("Frontend Error Detail:", err.response?.data);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">

      <div className="bg-slate-900 rounded-sm p-8 text-white mb-10 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
              <History size={32} className="text-teal-400" /> Credit Ledger
            </h1>
            <p className="text-slate-400 font-medium">
              Track your skill-sharing economy
            </p>
          </div>
          <button
            onClick={() => setIsBuyModalOpen(true)}
            className="bg-teal-600 hover:bg-teal-400 text-white px-6 py-3 rounded-full font-black text-sm transition-all shadow-lg shadow-teal-500/20 active:scale-95"
          >
            Buy Credits
          </button>
        </div>
        <Coins
          className="absolute -right-4 -bottom-4 text-white/10"
          size={150}
        />
      </div>

      <div className="space-y-4">
        {history.map((tx) => (
          <div
            key={tx._id}
            className="bg-white border border-slate-200 p-6 rounded-xl flex items-center justify-between hover:shadow-sm transition-all"
          >
            <div className="flex items-center gap-4">
              <div
                className={`p-3 rounded-2xl ${
                  tx.amount > 0
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-rose-50 text-rose-600"
                }`}
              >
                {tx.amount > 0 ? (
                  <ArrowUpRight size={24} />
                ) : (
                  <ArrowDownLeft size={24} />
                )}
              </div>
              <div>
                <p className="font-bold text-slate-900">{tx.description}</p>
                <p className="text-xs text-slate-400 font-medium">
                  {new Date(tx.createdAt).toLocaleDateString()} •{" "}
                  {new Date(tx.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
            <div
              className={`text-xl font-black ${
                tx.amount > 0 ? "text-emerald-500" : "text-slate-900"
              }`}
            >
              {tx.amount > 0 ? `+${tx.amount}` : tx.amount}
            </div>
          </div>
        ))}

        {history.length === 0 && (
          <div className="text-center py-20 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
            <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">
              No transactions yet
            </p>
          </div>
        )}
      </div>
      <BuyCreditsModal 
      isOpen={isBuyModalOpen} 
      onClose={() => setIsBuyModalOpen(false)} 
    />
    </div>
  );
};

export default CreditHistory;

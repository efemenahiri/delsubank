
import React, { useState } from 'react';
import { X, CreditCard, Landmark, Hash, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';

interface AddMoneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (amount: number) => void;
}

const AddMoneyModal: React.FC<AddMoneyModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState<'Card' | 'Transfer' | 'USSD' | null>(null);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleProceed = () => {
    if (step === 1 && method) {
      setStep(2);
    } else if (step === 2 && amount) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setStep(3);
        onSuccess(Number(amount));
      }, 2000);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative w-full max-w-md glass rounded-[40px] p-8 sm:p-10 border border-white/10 animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors">
          <X size={24} />
        </button>

        {step === 1 && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
            <div className="text-center">
              <h2 className="text-2xl font-black mb-2">Add Money</h2>
              <p className="text-slate-400 text-sm">Select your preferred payment method.</p>
            </div>

            <div className="space-y-3">
              {[
                { id: 'Card', icon: CreditCard, label: 'Debit Card', desc: 'Instant deposit from any card' },
                { id: 'Transfer', icon: Landmark, label: 'Bank Transfer', desc: 'Transfer to your Delsu account' },
                { id: 'USSD', icon: Hash, label: 'USSD Code', desc: 'Dial a code from your mobile' }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMethod(m.id as any)}
                  className={`w-full flex items-center space-x-4 p-4 rounded-2xl border transition-all ${
                    method === m.id 
                      ? 'bg-blue-600/10 border-blue-500 text-white' 
                      : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${method === m.id ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                    <m.icon size={24} />
                  </div>
                  <div className="text-left">
                    <p className="font-bold">{m.label}</p>
                    <p className="text-xs opacity-60">{m.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={handleProceed}
              disabled={!method}
              className="w-full gradient-bg py-5 rounded-2xl font-black text-lg glow-blue hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-30 flex items-center justify-center space-x-2"
            >
              <span>Continue</span>
              <ArrowRight size={20} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
            <div className="text-center">
              <h2 className="text-2xl font-black mb-2">Enter Amount</h2>
              <p className="text-slate-400 text-sm">How much would you like to add?</p>
            </div>

            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-2xl">₦</span>
              <input
                type="number"
                autoFocus
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full h-20 bg-slate-900 border border-slate-800 rounded-3xl pl-12 pr-6 text-3xl font-black focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {['1000', '5000', '10000'].map(val => (
                <button
                  key={val}
                  onClick={() => setAmount(val)}
                  className="py-3 rounded-xl bg-slate-800 text-sm font-bold hover:bg-slate-700 transition-colors"
                >
                  +₦{Number(val).toLocaleString()}
                </button>
              ))}
            </div>

            <button
              onClick={handleProceed}
              disabled={loading || !amount}
              className="w-full gradient-bg py-5 rounded-2xl font-black text-lg glow-blue hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-30 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <span>Deposit Funds</span>
                  <CheckCircle2 size={20} />
                </>
              )}
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="text-center space-y-8 py-6 animate-in zoom-in duration-500">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto text-green-500 animate-bounce">
              <CheckCircle2 size={48} />
            </div>
            <div>
              <h2 className="text-3xl font-black mb-2">Success!</h2>
              <p className="text-slate-400">
                ₦{Number(amount).toLocaleString()} has been successfully added to your account via {method}.
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-full gradient-bg py-5 rounded-2xl font-black text-lg glow-blue hover:opacity-90 transition-all"
            >
              Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddMoneyModal;

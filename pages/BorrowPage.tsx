
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Info, ShieldAlert, BadgePercent, Clock, CalendarCheck, CheckCircle2 } from 'lucide-react';
import { use2FA } from '../App';
import TwoFactorModal from '../components/TwoFactorModal';

const BorrowPage: React.FC = () => {
  const navigate = useNavigate();
  const { is2faEnabled } = use2FA();
  const [amount, setAmount] = useState(50000);
  const [duration, setDuration] = useState(3);
  const [show2faModal, setShow2faModal] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const interestRate = 0.025; // 2.5% monthly
  const totalInterest = amount * interestRate * duration;
  const totalRepayment = amount + totalInterest;
  const monthlyPayment = totalRepayment / duration;

  const handleApply = () => {
    if (is2faEnabled) {
      setShow2faModal(true);
    } else {
      processLoan();
    }
  };

  const processLoan = () => {
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-8 animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto text-green-500 animate-bounce">
          <CheckCircle2 size={64} />
        </div>
        <h1 className="text-4xl font-black">Loan Approved!</h1>
        <p className="text-slate-400 text-lg">₦{amount.toLocaleString()} has been credited to your account instantly.</p>
        <button 
          onClick={() => navigate('/dashboard')}
          className="gradient-bg px-10 py-4 rounded-2xl font-black text-lg glow-blue hover:opacity-90 transition-all"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-3xl font-black">Quick Loans</h1>
        <p className="text-slate-400">Get instant access to funds when you need them most.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 glass rounded-[40px] p-8 border border-white/10 space-y-10">
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <label className="text-lg font-bold">How much do you need?</label>
              <span className="text-2xl font-black text-blue-500">₦{amount.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="5000" 
              max="500000" 
              step="5000"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-3 bg-slate-800 rounded-full appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-xs text-slate-500 font-bold">
              <span>₦5,000</span>
              <span>₦500,000</span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <label className="text-lg font-bold">Repayment Duration</label>
              <span className="text-2xl font-black text-blue-500">{duration} Months</span>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 3, 6, 12].map(m => (
                <button 
                  key={m}
                  onClick={() => setDuration(m)}
                  className={`py-4 rounded-2xl font-bold transition-all ${duration === m ? 'gradient-bg text-white glow-blue' : 'glass border border-slate-700 text-slate-400 hover:text-white'}`}
                >
                  {m}m
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 bg-blue-500/5 rounded-3xl border border-blue-500/20 flex items-start space-x-4">
            <Info className="text-blue-500 shrink-0 mt-1" size={20} />
            <p className="text-sm text-slate-400 leading-relaxed">
              Your interest rate is based on your credit score of <span className="text-white font-bold">780</span>. Repay on time to increase your limit and decrease rates.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="glass rounded-[40px] p-8 border border-blue-500/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[50px]"></div>
            <h3 className="text-xl font-bold mb-8">Loan Summary</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center space-x-2 text-slate-500">
                  <BadgePercent size={16} />
                  <span>Interest Rate</span>
                </div>
                <span className="font-bold">2.5% Monthly</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center space-x-2 text-slate-500">
                  <Clock size={16} />
                  <span>Interest Amount</span>
                </div>
                <span className="font-bold">₦{totalInterest.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center space-x-2 text-slate-500">
                  <CalendarCheck size={16} />
                  <span>Total Repayment</span>
                </div>
                <span className="font-bold">₦{totalRepayment.toLocaleString()}</span>
              </div>
            </div>

            <div className="h-px bg-slate-800 mb-8"></div>

            <div className="text-center mb-10">
              <p className="text-slate-500 text-sm font-medium mb-1">Monthly Installment</p>
              <p className="text-4xl font-black text-white">₦{monthlyPayment.toLocaleString()}</p>
            </div>

            <button 
              onClick={handleApply}
              className="w-full gradient-bg py-5 rounded-2xl font-black text-xl glow-blue hover:opacity-90 active:scale-[0.98] transition-all"
            >
              {is2faEnabled ? 'Verify & Apply' : 'Apply Now'}
            </button>
          </div>

          <div className="glass p-6 rounded-3xl border border-white/5 flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
              <ShieldAlert size={24} />
            </div>
            <div className="text-xs">
              <p className="font-bold text-white mb-1">Strict Repayment Policy</p>
              <p className="text-slate-500">Failure to repay within terms affects your credit rating and access to future loans.</p>
            </div>
          </div>
        </div>
      </div>

      <TwoFactorModal 
        isOpen={show2faModal} 
        onClose={() => setShow2faModal(false)} 
        onSuccess={processLoan} 
        title="Loan Authentication"
      />
    </div>
  );
};

export default BorrowPage;

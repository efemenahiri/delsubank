
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, ArrowLeft, CheckCircle2, User } from 'lucide-react';
import { use2FA } from '../App';
import TwoFactorModal from '../components/TwoFactorModal';
import { SERVICE_PROVIDERS } from '../constants';

const BettingPage: React.FC = () => {
  const navigate = useNavigate();
  const { is2faEnabled } = use2FA();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [show2fa, setShow2fa] = useState(false);
  const [formData, setFormData] = useState({ userId: '', company: 'SportyBet', amount: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (is2faEnabled) setShow2fa(true);
    else processPayment();
  };

  const processPayment = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-8 animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto text-green-500 animate-bounce">
          <CheckCircle2 size={64} />
        </div>
        <h1 className="text-4xl font-black">Wallet Topped Up!</h1>
        <p className="text-slate-400">₦{formData.amount} has been added to your {formData.company} account ({formData.userId}).</p>
        <button onClick={() => navigate('/dashboard')} className="gradient-bg px-10 py-4 rounded-2xl font-black text-lg glow-blue hover:opacity-90 transition-all">
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto py-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <button onClick={() => navigate('/dashboard')} className="flex items-center space-x-2 text-slate-400 hover:text-white mb-8">
        <ArrowLeft size={20} />
        <span>Go Back</span>
      </button>

      <div className="glass rounded-[40px] p-8 border border-white/10">
        <div className="mb-10 text-center">
          <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-500">
            <Trophy size={32} />
          </div>
          <h1 className="text-3xl font-black mb-2">Betting Wallet</h1>
          <p className="text-slate-400">Fund your sports betting account instantly.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 ml-1">Betting Company</label>
            <select 
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
              value={formData.company}
              onChange={(e) => setFormData({...formData, company: e.target.value})}
            >
              {SERVICE_PROVIDERS.Betting.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 ml-1">User ID / Phone</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-11 pr-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter your betting User ID"
                required
                value={formData.userId}
                onChange={(e) => setFormData({...formData, userId: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 ml-1">Amount</label>
            <input 
              type="number" 
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="₦ 0.00"
              required
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full gradient-bg py-5 rounded-2xl font-black text-lg glow-blue hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Top Up Wallet'}
          </button>
        </form>
      </div>

      <TwoFactorModal 
        isOpen={show2fa} 
        onClose={() => setShow2fa(false)} 
        onSuccess={processPayment} 
        title="Betting Verification" 
      />
    </div>
  );
};

export default BettingPage;

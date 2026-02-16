
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, ArrowLeft, CheckCircle2, Clipboard } from 'lucide-react';
import { use2FA } from '../App';
import TwoFactorModal from '../components/TwoFactorModal';
import { SERVICE_PROVIDERS } from '../constants';

const ElectricityPage: React.FC = () => {
  const navigate = useNavigate();
  const { is2faEnabled } = use2FA();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [show2fa, setShow2fa] = useState(false);
  const [formData, setFormData] = useState({ meterNumber: '', provider: 'IKEDC', amount: '', type: 'Prepaid' });
  const [token, setToken] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (is2faEnabled) setShow2fa(true);
    else processPayment();
  };

  const processPayment = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setToken('4920-1045-8931-2051-9984');
      setSuccess(true);
    }, 2000);
  };

  const copyToken = () => {
    navigator.clipboard.writeText(token);
    alert('Token copied to clipboard!');
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto py-10 text-center space-y-8 animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto text-green-500 animate-bounce">
          <CheckCircle2 size={64} />
        </div>
        <h1 className="text-4xl font-black">Payment Successful!</h1>
        
        <div className="glass p-8 rounded-3xl border border-blue-500/20 space-y-4">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Your Prepaid Token</p>
          <p className="text-3xl font-mono text-blue-400 font-bold tracking-tighter">{token}</p>
          <button onClick={copyToken} className="flex items-center space-x-2 text-blue-500 hover:text-blue-400 mx-auto font-bold text-sm">
            <Clipboard size={16} />
            <span>Copy Token</span>
          </button>
        </div>

        <button onClick={() => navigate('/dashboard')} className="w-full gradient-bg py-5 rounded-2xl font-black text-lg glow-blue hover:opacity-90 transition-all">
          Return to Dashboard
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
            <Zap size={32} />
          </div>
          <h1 className="text-3xl font-black mb-2">Electricity Bill</h1>
          <p className="text-slate-400">Pay your power bills instantly.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex bg-slate-900 rounded-2xl p-1 mb-6">
            <button 
              type="button" 
              onClick={() => setFormData({...formData, type: 'Prepaid'})}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${formData.type === 'Prepaid' ? 'bg-slate-800 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Prepaid
            </button>
            <button 
              type="button" 
              onClick={() => setFormData({...formData, type: 'Postpaid'})}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${formData.type === 'Postpaid' ? 'bg-slate-800 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Postpaid
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 ml-1">Distribution Company (Disco)</label>
            <select 
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
              value={formData.provider}
              onChange={(e) => setFormData({...formData, provider: e.target.value})}
            >
              {SERVICE_PROVIDERS.Electricity.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 ml-1">Meter Number</label>
            <input 
              type="text" 
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter your 11-digit meter number"
              required
              value={formData.meterNumber}
              onChange={(e) => setFormData({...formData, meterNumber: e.target.value})}
            />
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
            {loading ? 'Processing...' : 'Pay Electricity Bill'}
          </button>
        </form>
      </div>

      <TwoFactorModal 
        isOpen={show2fa} 
        onClose={() => setShow2fa(false)} 
        onSuccess={processPayment} 
        title="Electricity Bill Verification" 
      />
    </div>
  );
};

export default ElectricityPage;

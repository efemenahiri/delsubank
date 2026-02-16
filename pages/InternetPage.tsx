
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { use2FA } from '../App';
import TwoFactorModal from '../components/TwoFactorModal';
import { SERVICE_PROVIDERS } from '../constants';

const InternetPage: React.FC = () => {
  const navigate = useNavigate();
  const { is2faEnabled } = use2FA();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [show2fa, setShow2fa] = useState(false);
  const [formData, setFormData] = useState({ phone: '', provider: 'MTN Fiber', plan: '10GB Monthly' });

  const PLANS = ['1.5GB Weekly', '5GB Monthly', '10GB Monthly', '20GB Monthly', 'Unlimited Monthly'];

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
        <h1 className="text-4xl font-black">Data Top-up Successful!</h1>
        <p className="text-slate-400">The {formData.plan} plan has been activated for {formData.phone}.</p>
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
            <Globe size={32} />
          </div>
          <h1 className="text-3xl font-black mb-2">Buy Data</h1>
          <p className="text-slate-400">Fast and reliable internet bundles.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 ml-1">Provider</label>
            <select 
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
              value={formData.provider}
              onChange={(e) => setFormData({...formData, provider: e.target.value})}
            >
              {SERVICE_PROVIDERS.Internet.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 ml-1">Select Plan</label>
            <select 
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
              value={formData.plan}
              onChange={(e) => setFormData({...formData, plan: e.target.value})}
            >
              {PLANS.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 ml-1">Device/Phone Number</label>
            <input 
              type="tel" 
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="080 0000 0000"
              required
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full gradient-bg py-5 rounded-2xl font-black text-lg glow-blue hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Proceed to Payment'}
          </button>
        </form>
      </div>

      <TwoFactorModal 
        isOpen={show2fa} 
        onClose={() => setShow2fa(false)} 
        onSuccess={processPayment} 
        title="Data Top-up Verification" 
      />
    </div>
  );
};

export default InternetPage;

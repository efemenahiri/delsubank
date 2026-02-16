
import React, { useState } from 'react';
import { INVESTMENTS } from '../constants';
import { TrendingUp, Award, Zap, ArrowUpRight, BarChart3, Globe, CheckCircle2, ShieldCheck } from 'lucide-react';
import { use2FA } from '../App';
import TwoFactorModal from '../components/TwoFactorModal';

const InvestmentCard: React.FC<{ item: any; onInvest: (item: any) => void }> = ({ item, onInvest }) => (
  <div className="glass rounded-[40px] p-8 border border-white/10 group hover:border-blue-500/30 transition-all">
    <div className="flex justify-between items-start mb-6">
      <div className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
        item.risk === 'Low' ? 'bg-green-500/10 text-green-500' :
        item.risk === 'Medium' ? 'bg-orange-500/10 text-orange-500' : 'bg-red-500/10 text-red-500'
      }`}>
        {item.risk} Risk
      </div>
      <div className="text-right">
        <p className="text-xs text-slate-500 uppercase font-bold">ROI</p>
        <p className="text-xl font-black text-blue-500">{item.roi}</p>
      </div>
    </div>

    <h4 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{item.name}</h4>
    <p className="text-slate-400 text-sm mb-8 leading-relaxed h-12 line-clamp-2">{item.description}</p>

    <div className="grid grid-cols-2 gap-4">
      <button className="py-4 bg-slate-800 rounded-2xl font-bold text-slate-300 hover:bg-slate-700 transition-all">
        Details
      </button>
      <button 
        onClick={() => onInvest(item)}
        className="py-4 gradient-bg rounded-2xl font-bold text-white glow-blue hover:opacity-90 transition-all"
      >
        Invest
      </button>
    </div>
  </div>
);

const InvestPage: React.FC = () => {
  const { is2faEnabled } = use2FA();
  const [selectedInvest, setSelectedInvest] = useState<any>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [show2fa, setShow2fa] = useState(false);
  const [success, setSuccess] = useState(false);
  const [amount, setAmount] = useState('50000');

  const handleInvestClick = (item: any) => {
    setSelectedInvest(item);
    setShowConfirm(true);
  };

  const handleConfirm = () => {
    setShowConfirm(false);
    if (is2faEnabled) {
      setShow2fa(true);
    } else {
      processInvestment();
    }
  };

  const processInvestment = () => {
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-8 animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto text-green-500 animate-bounce">
          <CheckCircle2 size={64} />
        </div>
        <h1 className="text-4xl font-black">Investment Successful!</h1>
        <p className="text-slate-400 text-lg">You have successfully invested <span className="text-white font-bold">₦{Number(amount).toLocaleString()}</span> in {selectedInvest?.name}.</p>
        <button 
          onClick={() => window.location.reload()} 
          className="gradient-bg px-10 py-4 rounded-2xl font-black text-lg glow-blue hover:opacity-90 transition-all"
        >
          View Portfolio
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 glass rounded-[40px] p-8 border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-[80px]"></div>
          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-black">Investment Portfolio</h1>
              <p className="text-slate-400">Total balance of your active investments.</p>
            </div>
            <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center text-white glow-blue">
              <TrendingUp size={28} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-1">
              <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Total Invested</p>
              <p className="text-3xl font-black">₦2,400,000</p>
              <div className="flex items-center text-green-500 text-xs font-bold">
                <ArrowUpRight size={14} className="mr-1" />
                <span>+12.4% this year</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Total ROI</p>
              <p className="text-3xl font-black">₦297,600</p>
            </div>
            <div className="space-y-1">
              <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Active Plans</p>
              <p className="text-3xl font-black">04</p>
            </div>
          </div>

          <div className="mt-12 h-40 bg-slate-900/50 rounded-3xl border border-slate-800 flex items-center justify-center">
            <div className="text-center text-slate-500 flex flex-col items-center">
              <BarChart3 size={40} className="mb-2 opacity-50" />
              <p className="font-medium">Market Performance Visualizer</p>
              <p className="text-xs">Coming soon to dashboard</p>
            </div>
          </div>
        </div>

        <div className="glass rounded-[40px] p-8 border border-blue-500/20 relative">
          <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white mb-6">
            <Zap size={24} />
          </div>
          <h3 className="text-xl font-bold mb-4">Delsu Advisor</h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            "Based on your student status and current balance, we recommend low-to-medium risk mutual funds for stable 12% annual growth."
          </p>
          <button className="w-full py-4 glass border border-blue-500/30 text-blue-400 font-bold rounded-2xl hover:bg-blue-500 hover:text-white transition-all">
            Get Personalised Plan
          </button>
        </div>
      </div>

      <div className="pt-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Investment Marketplace</h2>
          <div className="flex space-x-2">
            {['All', 'Agro', 'Stocks', 'Crypto'].map(cat => (
              <button key={cat} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${cat === 'All' ? 'bg-blue-600 text-white' : 'glass text-slate-400 hover:text-white'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INVESTMENTS.map(item => <InvestmentCard key={item.id} item={item} onInvest={handleInvestClick} />)}
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowConfirm(false)}></div>
          <div className="relative w-full max-w-md glass rounded-[40px] p-10 border border-white/10 animate-in fade-in zoom-in">
            <h2 className="text-2xl font-black mb-6">Invest in {selectedInvest?.name}</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Investment Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">₦</span>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-10 pr-5 py-4 font-bold text-xl outline-none"
                  />
                </div>
              </div>
              <div className="p-4 bg-blue-600/5 rounded-2xl border border-blue-500/20 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Projected ROI</span>
                  <span className="text-blue-400 font-bold">{selectedInvest?.roi}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Risk Level</span>
                  <span className={`font-bold ${selectedInvest?.risk === 'Low' ? 'text-green-500' : 'text-orange-500'}`}>{selectedInvest?.risk}</span>
                </div>
              </div>
              <button 
                onClick={handleConfirm}
                className="w-full gradient-bg py-5 rounded-2xl font-black text-lg glow-blue"
              >
                Confirm Investment
              </button>
            </div>
          </div>
        </div>
      )}

      <TwoFactorModal 
        isOpen={show2fa} 
        onClose={() => setShow2fa(false)} 
        onSuccess={processInvestment} 
        title="Investment Verification"
      />
    </div>
  );
};

export default InvestPage;

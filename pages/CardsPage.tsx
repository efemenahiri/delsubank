
import React, { useState } from 'react';
import { CreditCard, Plus, ShieldCheck, Eye, EyeOff, Lock } from 'lucide-react';
import { MOCK_USER } from '../constants';

const CardsPage: React.FC = () => {
  const [showNumbers, setShowNumbers] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black">Your Cards</h1>
          <p className="text-slate-400">Manage your virtual and physical cards.</p>
        </div>
        <button className="gradient-bg px-6 py-3 rounded-2xl font-black text-sm flex items-center space-x-2 glow-blue hover:scale-105 transition-all">
          <Plus size={18} />
          <span>New Virtual Card</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="relative group cursor-pointer perspective-1000">
            <div className="w-full h-56 rounded-[32px] gradient-bg p-8 text-white shadow-2xl shadow-blue-500/20 relative overflow-hidden transition-all duration-500 hover:scale-[1.02]">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <CreditCard size={28} />
                  </div>
                  <p className="text-xl font-black tracking-widest italic opacity-80">VISA</p>
                </div>

                <div>
                  <div className="flex items-center space-x-4 mb-4">
                    <p className="text-2xl font-mono tracking-[0.2em]">
                      {showNumbers ? '4532 9901 2451 8892' : '•••• •••• •••• 8892'}
                    </p>
                    <button onClick={() => setShowNumbers(!showNumbers)} className="opacity-60 hover:opacity-100">
                      {showNumbers ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest opacity-60 mb-1">Card Holder</p>
                      <p className="font-bold text-sm uppercase">{MOCK_USER.fullName}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest opacity-60 mb-1">Expires</p>
                      <p className="font-bold text-sm">12 / 28</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass rounded-[40px] p-8 border border-white/10 space-y-6">
            <h3 className="text-lg font-bold">Card Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                    <Lock size={20} />
                  </div>
                  <div>
                    <p className="font-bold">Freeze Card</p>
                    <p className="text-xs text-slate-500">Temporarily disable this card</p>
                  </div>
                </div>
                <button className="relative w-12 h-6 bg-slate-800 rounded-full transition-colors">
                  <div className="absolute top-1 left-1 w-4 h-4 bg-slate-500 rounded-full"></div>
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <p className="font-bold">Safe Mode</p>
                    <p className="text-xs text-slate-500">Extra verification for large spending</p>
                  </div>
                </div>
                <button className="relative w-12 h-6 bg-blue-600 rounded-full">
                  <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full"></div>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-[40px] p-8 border border-white/10">
            <h3 className="text-xl font-bold mb-6">Card Benefits</h3>
            <div className="space-y-6">
              {[
                { title: 'Global Acceptance', desc: 'Use your card on millions of websites worldwide.' },
                { title: 'Cashback Rewards', desc: 'Earn 1% cashback on all online purchases.' },
                { title: 'Enhanced Security', desc: 'Dynamic CVV and 3D Secure protection.' }
              ].map((benefit, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                  <div>
                    <p className="font-bold text-sm mb-1">{benefit.title}</p>
                    <p className="text-xs text-slate-500 leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-8 rounded-[40px] bg-slate-900 border border-slate-800 flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-500">
              <Plus size={24} />
            </div>
            <div>
              <p className="font-bold text-sm">Add New Card</p>
              <p className="text-xs text-slate-500">Physical card delivery coming soon.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardsPage;

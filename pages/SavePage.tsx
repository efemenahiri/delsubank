import React, { useState } from 'react';
import { PiggyBank, Plus, Target, Heart, Plane, Smartphone, Home, ShieldCheck } from 'lucide-react';

// Fixed: Added React.FC type to handle standard React props like 'key'
const SavingsGoalCard: React.FC<{ goal: any }> = ({ goal }) => {
  const progress = (goal.current / goal.target) * 100;
  
  return (
    <div className="glass rounded-3xl p-6 border border-white/10 group hover:border-blue-500/30 transition-all relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 blur-[40px] -z-10"></div>
      
      <div className="flex justify-between items-start mb-6">
        <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${goal.color}`}>
          <goal.icon size={28} />
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Target</p>
          <p className="text-xl font-black">₦{goal.target.toLocaleString()}</p>
        </div>
      </div>

      <h4 className="text-lg font-bold mb-1">{goal.name}</h4>
      <p className="text-sm text-slate-500 mb-6">Deadline: {goal.deadline}</p>

      <div className="space-y-2">
        <div className="flex justify-between text-xs font-bold">
          <span className="text-blue-400">{progress.toFixed(0)}% Completed</span>
          <span className="text-slate-400">₦{goal.current.toLocaleString()} saved</span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full gradient-bg transition-all duration-1000 ease-out" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <button className="w-full mt-6 py-3 rounded-xl bg-white/5 border border-white/5 font-bold hover:bg-blue-600 hover:text-white transition-all">
        Add Funds
      </button>
    </div>
  );
};

const SavePage: React.FC = () => {
  const [goals] = useState([
    { id: 1, name: 'New iPhone 15 Pro', target: 1200000, current: 450000, deadline: 'Dec 2024', icon: Smartphone, color: 'text-purple-400' },
    { id: 2, name: 'Summer Trip to Lagos', target: 200000, current: 180000, deadline: 'Aug 2024', icon: Plane, color: 'text-blue-400' },
    { id: 3, name: 'Emergency Fund', target: 500000, current: 150000, deadline: 'No Deadline', icon: ShieldCheck, color: 'text-green-400' },
    { id: 4, name: 'Family House Fund', target: 5000000, current: 250000, deadline: 'Jan 2026', icon: Home, color: 'text-cyan-400' },
  ]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black">Savings Goals</h1>
          <p className="text-slate-400">Plan your future and save for what matters.</p>
        </div>
        <button className="gradient-bg w-14 h-14 rounded-2xl flex items-center justify-center text-white glow-blue hover:scale-105 transition-all">
          <Plus size={28} />
        </button>
      </div>

      {/* Auto-save Banner */}
      <div className="glass p-8 rounded-[40px] border border-blue-500/20 relative overflow-hidden flex flex-col md:flex-row items-center gap-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[80px]"></div>
        <div className="w-20 h-20 rounded-3xl gradient-bg flex items-center justify-center shrink-0 glow-blue">
          <PiggyBank size={40} />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-2xl font-bold mb-2">Enable Smart Auto-Save</h3>
          <p className="text-slate-400 leading-relaxed">
            Round up your spare change on every transaction and automatically fund your goals. Users with auto-save active reach their targets 2x faster.
          </p>
        </div>
        <button className="px-8 py-4 bg-white text-blue-600 font-black rounded-2xl hover:scale-105 transition-all">
          Enable Now
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map(goal => <SavingsGoalCard key={goal.id} goal={goal} />)}
        
        {/* Create New Goal Placeholder */}
        <button className="glass rounded-3xl p-8 border border-dashed border-slate-700 flex flex-col items-center justify-center group hover:border-blue-500/50 transition-all min-h-[300px]">
          <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4 text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
            <Plus size={32} />
          </div>
          <span className="font-bold text-slate-500 group-hover:text-white">Create New Goal</span>
        </button>
      </div>
    </div>
  );
};

export default SavePage;
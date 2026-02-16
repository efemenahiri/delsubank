
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { MOCK_TRANSACTIONS, CATEGORY_ICONS } from '../constants';
import { Filter, Download, Calendar } from 'lucide-react';

const SPENDING_DATA = [
  { name: 'Food', value: 12500, color: '#3B82F6' },
  { name: 'Shopping', value: 35000, color: '#8B5CF6' },
  { name: 'Utilities', value: 8000, color: '#06B6D4' },
  { name: 'Betting', value: 2500, color: '#F59E0B' },
  { name: 'Transport', value: 5000, color: '#EF4444' },
];

const SpendPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black">Spend Analytics</h1>
          <p className="text-slate-400">Detailed breakdown of your monthly expenditure.</p>
        </div>
        <div className="flex space-x-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center space-x-2 glass border border-slate-800 px-4 py-2.5 rounded-xl text-slate-300 hover:text-white transition-all">
            <Filter size={18} />
            <span>Filter</span>
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center space-x-2 glass border border-slate-800 px-4 py-2.5 rounded-xl text-slate-300 hover:text-white transition-all">
            <Download size={18} />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 glass rounded-[40px] p-8 border border-white/10">
          <h3 className="text-xl font-bold mb-6">By Category</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={SPENDING_DATA}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {SPENDING_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{backgroundColor: '#1E293B', border: 'none', borderRadius: '12px'}}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4 mt-4">
            {SPENDING_DATA.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                  <span className="text-slate-300 font-medium">{item.name}</span>
                </div>
                <span className="font-bold">₦{item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 glass rounded-[40px] p-8 border border-white/10">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold">Transaction History</h3>
            <div className="flex items-center space-x-2 text-slate-400 text-sm">
              <Calendar size={16} />
              <span>May 2024</span>
            </div>
          </div>
          
          <div className="space-y-6">
            {MOCK_TRANSACTIONS.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between group cursor-pointer p-2 rounded-2xl hover:bg-white/5 transition-all">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-slate-800 text-slate-400 transition-colors group-hover:bg-blue-500/10 group-hover:text-blue-500`}>
                    {CATEGORY_ICONS[tx.category]}
                  </div>
                  <div>
                    <p className="font-semibold text-white group-hover:text-blue-400 transition-colors">{tx.description}</p>
                    <div className="flex items-center space-x-2 text-xs text-slate-500">
                      <span>{tx.date}</span>
                      <span>•</span>
                      <span className="text-blue-500">{tx.category}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-black ${tx.type === 'Credit' ? 'text-green-500' : 'text-white'}`}>
                    {tx.type === 'Credit' ? '+' : '-'}₦{tx.amount.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-slate-600 uppercase tracking-widest">Successful</p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-10 py-4 glass border border-slate-800 rounded-2xl font-bold text-slate-400 hover:text-white hover:border-slate-700 transition-all">
            Load More History
          </button>
        </div>
      </div>
    </div>
  );
};

export default SpendPage;

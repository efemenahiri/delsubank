
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Eye, 
  EyeOff, 
  Plus, 
  ArrowRightLeft, 
  Smartphone, 
  Globe, 
  Trophy, 
  Zap, 
  ChevronRight,
  TrendingUp,
  ShieldCheck,
  PiggyBank,
  Wallet
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_USER, MOCK_TRANSACTIONS, CATEGORY_ICONS } from '../constants';
import AddMoneyModal from '../components/AddMoneyModal';

const chartData = [
  { name: 'Mon', amount: 4000 },
  { name: 'Tue', amount: 3000 },
  { name: 'Wed', amount: 5000 },
  { name: 'Thu', amount: 2780 },
  { name: 'Fri', amount: 1890 },
  { name: 'Sat', amount: 2390 },
  { name: 'Sun', amount: 3490 },
];

const ActionButton = ({ icon: Icon, label, path }: { icon: any, label: string, path: string }) => (
  <Link to={path} className="flex flex-col items-center group">
    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl glass flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-blue-600/20 group-hover:border-blue-500/50 transition-all duration-300">
      <Icon size={24} className="text-blue-500 group-hover:text-blue-400" />
    </div>
    <span className="text-xs sm:text-sm font-medium text-slate-400 group-hover:text-white">{label}</span>
  </Link>
);

const FinanceCard = ({ icon: Icon, label, value, path, color }: { icon: any, label: string, value: string, path: string, color: string }) => (
  <Link to={path} className="glass p-5 sm:p-6 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all group overflow-hidden relative">
    <div className={`absolute top-0 right-0 w-24 h-24 blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity ${color}`}></div>
    <div className="relative z-10">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-white/5 ${color.replace('bg-', 'text-')}`}>
        <Icon size={20} />
      </div>
      <h3 className="text-slate-400 text-sm font-medium mb-1">{label}</h3>
      <p className="text-xl font-bold text-white">{value}</p>
    </div>
  </Link>
);

const Dashboard: React.FC = () => {
  const [showBalance, setShowBalance] = useState(true);
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [currentBalance, setCurrentBalance] = useState(() => {
    const saved = localStorage.getItem('delsu_current_balance');
    return saved ? Number(saved) : MOCK_USER.balance;
  });

  useEffect(() => {
    localStorage.setItem('delsu_current_balance', currentBalance.toString());
  }, [currentBalance]);

  const handleAddMoneySuccess = (amount: number) => {
    setCurrentBalance(prev => prev + amount);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Welcome & Balance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 relative overflow-hidden rounded-[40px] gradient-bg p-8 sm:p-10 text-white shadow-2xl shadow-blue-500/20 group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-lg font-medium opacity-80 mb-1">Total Available Balance</h2>
                <div className="flex items-center space-x-4">
                  <p className="text-4xl sm:text-5xl font-black tracking-tight">
                    {showBalance ? `₦${currentBalance.toLocaleString()}` : '••••••••'}
                  </p>
                  <button 
                    onClick={() => setShowBalance(!showBalance)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    {showBalance ? <EyeOff size={24} /> : <Eye size={24} />}
                  </button>
                </div>
              </div>
              <div className="hidden sm:block">
                <Link to="/profile" className="w-16 h-16 rounded-full border-2 border-white/20 p-1 hover:scale-110 transition-transform block">
                  <img src="https://picsum.photos/seed/profile/100" className="w-full h-full rounded-full object-cover" alt="User" />
                </Link>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setShowAddMoney(true)}
                className="flex-1 sm:flex-none bg-white text-blue-600 px-8 py-3.5 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-slate-100 transition-all active:scale-95 shadow-lg shadow-white/10"
              >
                <Plus size={20} />
                <span>Add Money</span>
              </button>
              <Link to="/transfer" className="flex-1 sm:flex-none bg-white/20 backdrop-blur-md px-8 py-3.5 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-white/30 transition-all active:scale-95">
                <ArrowRightLeft size={20} />
                <span>Send Money</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="glass rounded-[40px] p-8 flex flex-col justify-center border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Quick Services</h3>
            <span className="text-sm text-slate-500">Fast & Secure</span>
          </div>
          <div className="grid grid-cols-4 gap-4">
            <ActionButton icon={ArrowRightLeft} label="Transfer" path="/transfer" />
            <ActionButton icon={Smartphone} label="Airtime" path="/airtime" />
            <ActionButton icon={Globe} label="Data" path="/internet" />
            <ActionButton icon={Zap} label="Light" path="/electricity" />
          </div>
        </div>
      </div>

      {/* Finance Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <FinanceCard 
          icon={Wallet} 
          label="Spend" 
          value="₦23,500.00" 
          path="/spend" 
          color="bg-blue-500" 
        />
        <FinanceCard 
          icon={PiggyBank} 
          label="Save" 
          value="₦500,000.00" 
          path="/save" 
          color="bg-green-500" 
        />
        <FinanceCard 
          icon={TrendingUp} 
          label="Invest" 
          value="₦2.4M" 
          path="/invest" 
          color="bg-purple-500" 
        />
        <FinanceCard 
          icon={ShieldCheck} 
          label="Borrow" 
          value="₦0.00" 
          path="/borrow" 
          color="bg-cyan-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Spending Analysis */}
        <div className="lg:col-span-2 glass rounded-[40px] p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold">Spending Analysis</h3>
            <select className="bg-slate-800 text-slate-300 text-sm rounded-xl px-4 py-2 border-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E293B" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{backgroundColor: '#1E293B', border: 'none', borderRadius: '12px', color: '#fff'}}
                  itemStyle={{color: '#fff'}}
                />
                <Area type="monotone" dataKey="amount" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorAmt)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="glass rounded-[40px] p-8 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Recent Activity</h3>
            <Link to="/spend" className="text-sm text-blue-500 hover:underline">See All</Link>
          </div>
          <div className="space-y-6 flex-1">
            {MOCK_TRANSACTIONS.slice(0, 5).map((tx) => (
              <Link to="/spend" key={tx.id} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                    tx.type === 'Credit' ? 'bg-green-500/10 text-green-500' : 'bg-slate-800 text-slate-400 group-hover:bg-blue-500/10 group-hover:text-blue-500'
                  }`}>
                    {CATEGORY_ICONS[tx.category] || <Globe size={20} />}
                  </div>
                  <div>
                    <p className="font-semibold text-white group-hover:text-blue-400 transition-colors">{tx.description}</p>
                    <p className="text-xs text-slate-500">{tx.date}</p>
                  </div>
                </div>
                <p className={`font-bold ${tx.type === 'Credit' ? 'text-green-500' : 'text-slate-300'}`}>
                  {tx.type === 'Credit' ? '+' : '-'}₦{tx.amount.toLocaleString()}
                </p>
              </Link>
            ))}
          </div>
          <Link to="/transfer" className="mt-8 w-full py-4 glass border border-blue-500/20 text-blue-500 font-bold rounded-2xl text-center hover:bg-blue-500 hover:text-white transition-all">
            New Transaction
          </Link>
        </div>
      </div>

      <AddMoneyModal 
        isOpen={showAddMoney} 
        onClose={() => setShowAddMoney(false)} 
        onSuccess={handleAddMoneySuccess} 
      />
    </div>
  );
};

export default Dashboard;

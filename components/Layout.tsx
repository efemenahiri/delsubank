
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ArrowRightLeft, 
  PieChart, 
  PiggyBank, 
  HandCoins, 
  TrendingUp, 
  Settings, 
  LogOut,
  Bell,
  Menu,
  X,
  CreditCard,
  User as UserIcon,
  Shield
} from 'lucide-react';
import { MOCK_USER } from '../constants';
import { use2FA } from '../App';

const SidebarItem: React.FC<{ icon: any, label: string, path: string, active: boolean }> = ({ icon: Icon, label, path, active }) => (
  <Link 
    to={path}
    className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
      active 
        ? 'bg-blue-600 text-white glow-blue' 
        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </Link>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = use2FA();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: ArrowRightLeft, label: 'Transactions', path: '/spend' },
    { icon: PiggyBank, label: 'Save', path: '/save' },
    { icon: HandCoins, label: 'Borrow', path: '/borrow' },
    { icon: TrendingUp, label: 'Invest', path: '/invest' },
    { icon: CreditCard, label: 'Cards', path: '/cards' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-[#0A0E17]">
      {/* Sidebar - Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 glass border-r border-slate-800 transform transition-transform duration-300 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full p-6">
          <Link to="/dashboard" className="flex items-center space-x-2 mb-10 px-2 group">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform">D</div>
            <h1 className="text-xl font-bold tracking-tight">Delsu Bank</h1>
          </Link>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => (
              <SidebarItem 
                key={item.path} 
                {...item} 
                active={location.pathname === item.path} 
              />
            ))}
          </nav>

          <div className="mt-auto space-y-2">
            <SidebarItem 
              icon={Shield} 
              label="Security" 
              path="/security" 
              active={location.pathname === '/security'} 
            />
            <button 
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-all duration-300"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 relative min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-40 h-16 glass border-b border-slate-800 flex items-center justify-between px-6 lg:px-10">
          <button 
            className="lg:hidden text-slate-400 p-2"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="hidden lg:block text-slate-400 font-medium">
            Smart Banking <span className="text-blue-500">Simplified.</span>
          </div>

          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#0A0E17]"></span>
            </button>
            <Link to="/profile" className="flex items-center space-x-3 pl-4 border-l border-slate-800 hover:opacity-80 transition-opacity">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-white">{MOCK_USER.fullName}</p>
                <p className="text-xs text-slate-500">{MOCK_USER.accountType} Account</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 font-medium border border-slate-700">
                {MOCK_USER.fullName.split(' ').map(n => n[0]).join('')}
              </div>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6 lg:p-10 max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;

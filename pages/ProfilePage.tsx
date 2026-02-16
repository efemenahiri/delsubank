
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Smartphone, Shield, LogOut, Camera, ChevronRight } from 'lucide-react';
import { MOCK_USER } from '../constants';
import { use2FA } from '../App';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = use2FA();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center space-x-6">
        <div className="relative group">
          <div className="w-24 h-24 rounded-[40px] bg-slate-800 flex items-center justify-center text-slate-400 font-bold text-3xl border-2 border-slate-700 overflow-hidden">
            <img src="https://picsum.photos/seed/profile/200" className="w-full h-full object-cover" alt="Profile" />
          </div>
          <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white border-2 border-[#0A0E17] hover:scale-110 transition-transform">
            <Camera size={14} />
          </button>
        </div>
        <div>
          <h1 className="text-3xl font-black">{MOCK_USER.fullName}</h1>
          <p className="text-slate-400">{MOCK_USER.accountType} Account • {MOCK_USER.accountNumber}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="glass rounded-[40px] p-8 border border-white/10">
            <h3 className="text-xl font-bold mb-6">Personal Details</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Full Name</p>
                    <p className="font-bold">{MOCK_USER.fullName}</p>
                  </div>
                </div>
                <button className="text-xs text-blue-500 hover:underline">Edit</button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Email</p>
                    <p className="font-bold">{MOCK_USER.email}</p>
                  </div>
                </div>
                <button className="text-xs text-blue-500 hover:underline">Edit</button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-green-500/10 text-green-500 flex items-center justify-center">
                    <Smartphone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Phone</p>
                    <p className="font-bold">{MOCK_USER.phoneNumber}</p>
                  </div>
                </div>
                <button className="text-xs text-blue-500 hover:underline">Edit</button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-[40px] p-8 border border-white/10">
            <h3 className="text-xl font-bold mb-6">Account Management</h3>
            <div className="space-y-2">
              <button 
                onClick={() => navigate('/security')}
                className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-all group"
              >
                <div className="flex items-center space-x-4">
                  <Shield size={20} className="text-slate-400 group-hover:text-blue-500" />
                  <span className="font-bold">Security Settings</span>
                </div>
                <ChevronRight size={18} className="text-slate-600" />
              </button>
              <button className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-all group">
                <div className="flex items-center space-x-4">
                  <Shield size={20} className="text-slate-400 group-hover:text-blue-500" />
                  <span className="font-bold">Limits & KYC</span>
                </div>
                <ChevronRight size={18} className="text-slate-600" />
              </button>
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-red-500/10 transition-all group"
              >
                <div className="flex items-center space-x-4">
                  <LogOut size={20} className="text-red-500" />
                  <span className="font-bold text-red-500">Sign Out</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

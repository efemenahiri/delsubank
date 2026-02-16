
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowRight } from 'lucide-react';
import { use2FA } from '../App';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = use2FA();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login(); // Set global auth state
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0E17] p-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] animate-pulse delay-700"></div>

      <div className="w-full max-w-md relative z-10 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-10">
          <Link to="/" className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center text-white font-bold text-3xl mx-auto mb-6 glow-blue block hover:scale-110 transition-transform">D</Link>
          <h1 className="text-4xl font-black mb-2 tracking-tight">Welcome Back</h1>
          <p className="text-slate-400">Sign in to access your Delsu Bank dashboard.</p>
        </div>

        <div className="glass p-8 sm:p-10 rounded-[40px] border border-white/10">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Email or Phone Number</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input 
                  type="text" 
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-12 pr-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white placeholder:text-slate-600 placeholder:text-xs"
                  placeholder="Enter your registered email or phone number"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-medium text-slate-300">Password</label>
                <button type="button" className="text-xs text-blue-500 hover:underline">Reset it here</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-12 pr-12 py-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white placeholder:text-slate-600 placeholder:text-xs"
                  placeholder="Enter your password"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-3 ml-1">
              <input type="checkbox" className="w-5 h-5 rounded-lg bg-slate-800 border-slate-700 text-blue-500 focus:ring-blue-500 focus:ring-offset-0 cursor-pointer" />
              <span className="text-sm text-slate-400">Keep me signed in on this device</span>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full gradient-bg py-5 rounded-2xl font-black text-lg glow-blue hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Signing you in...</span>
                </div>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-slate-500">Don’t have an account? <Link to="/register" className="text-blue-500 font-bold hover:underline">Create one now</Link></p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center space-y-2 text-slate-600">
          <div className="flex items-center space-x-2">
            <ShieldCheck size={18} />
            <span className="text-xs font-bold uppercase tracking-widest">Two-factor authentication supported</span>
          </div>
          <p className="text-[10px] text-slate-700">Protected by advanced authentication security.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

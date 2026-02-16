
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Smartphone, Lock, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [strength, setStrength] = useState(0);
  const [strengthText, setStrengthText] = useState('Empty');

  // Calculate password strength
  useEffect(() => {
    let score = 0;
    if (!password) {
      setStrength(0);
      setStrengthText('Empty');
      return;
    }

    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;

    setStrength(score);

    switch (score) {
      case 1: setStrengthText('Weak'); break;
      case 2: setStrengthText('Fair'); break;
      case 3: setStrengthText('Good'); break;
      case 4: setStrengthText('Strong'); break;
      default: setStrengthText('Weak');
    }
  }, [password]);

  const getStrengthColor = (index: number) => {
    if (index >= strength) return 'bg-slate-800';
    if (strength === 1) return 'bg-red-500';
    if (strength === 2) return 'bg-orange-500';
    if (strength === 3) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0A0E17] p-6">
        <div className="text-center space-y-6 animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto text-green-500 animate-bounce">
            <CheckCircle2 size={64} />
          </div>
          <h1 className="text-4xl font-black">Account Created!</h1>
          <p className="text-slate-400">Your account has been successfully created.</p>
          <p className="text-slate-500">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0E17] p-6 relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
      
      <div className="w-full max-w-xl relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-500">
        <div className="text-center mb-10">
          <Link to="/" className="inline-block w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center text-white font-bold text-2xl mb-6 mx-auto">D</Link>
          <h1 className="text-4xl font-black mb-2">Create Your Delsu Bank Account</h1>
          <p className="text-slate-400">Open your secure digital banking account in minutes.</p>
        </div>

        <div className="glass p-8 sm:p-10 rounded-[40px] border border-white/10">
          <form onSubmit={handleRegister} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input type="text" className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-11 pr-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-white transition-all placeholder:text-slate-600 placeholder:text-xs" placeholder="Enter your full legal name" required />
                </div>
                <p className="text-[10px] text-slate-500 px-1">This name must match your official identification.</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input type="email" className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-11 pr-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-white transition-all placeholder:text-slate-600 placeholder:text-xs" placeholder="Enter your email address" required />
                </div>
                <p className="text-[10px] text-slate-500 px-1">We'll send important account updates to this email.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Phone Number</label>
                <div className="relative">
                  <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input type="tel" className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-11 pr-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-white transition-all placeholder:text-slate-600 placeholder:text-xs" placeholder="Enter your active mobile number" required />
                </div>
                <p className="text-[10px] text-slate-500 px-1">Used for account verification and security alerts.</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Select Account Type</label>
                <select className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-white appearance-none cursor-pointer">
                  <option value="student">Student Savings Account</option>
                  <option value="personal">Personal Savings Account</option>
                  <option value="current">Current Account</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Create Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type="password" 
                    className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-11 pr-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-white transition-all placeholder:text-slate-600 placeholder:text-xs" 
                    placeholder="Create a secure password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="flex space-x-1.5 mt-2 px-1">
                  {[0, 1, 2, 3].map((i) => (
                    <div 
                      key={i} 
                      className={`h-1 flex-1 rounded-full transition-all duration-500 ${getStrengthColor(i)}`}
                    ></div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-500 px-1 mt-1">
                  Minimum 8 characters. Include uppercase, lowercase, and a number.
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type="password" 
                    className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-11 pr-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-white transition-all placeholder:text-slate-600 placeholder:text-xs" 
                    placeholder="Re-enter your password" 
                    required 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
                {password && confirmPassword && password !== confirmPassword && (
                  <p className="text-[10px] text-red-500 px-1">Passwords do not match.</p>
                )}
              </div>
            </div>

            <div className="flex items-start space-x-3 ml-1">
              <input type="checkbox" className="mt-1 w-5 h-5 rounded-lg bg-slate-800 border-slate-700 text-blue-500 focus:ring-blue-500 cursor-pointer" required />
              <span className="text-xs text-slate-400 leading-relaxed">I agree to the <span className="text-blue-500 underline">Terms of Service</span> and <span className="text-blue-500 underline">Privacy Policy</span> of Delsu Bank.</span>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full gradient-bg py-5 rounded-2xl font-black text-lg glow-blue hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Creating your account...</span>
                </div>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-slate-500">Already have an account? <Link to="/login" className="text-blue-500 font-bold hover:underline">Sign in here</Link></p>
          </div>
        </div>
        
        <div className="mt-8 flex items-center justify-center space-x-2 text-slate-600">
          <ShieldCheck size={18} />
          <span className="text-xs font-bold uppercase tracking-widest">Your data is securely encrypted</span>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

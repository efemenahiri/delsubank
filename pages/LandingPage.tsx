
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Zap, 
  ShieldCheck, 
  Smartphone, 
  ArrowRight, 
  CreditCard, 
  PiggyBank, 
  TrendingUp, 
  Globe 
} from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="bg-[#0A0E17] text-white selection:bg-blue-500 selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-white font-bold text-xl glow-blue">D</div>
            <span className="text-2xl font-bold tracking-tight">Delsu Bank</span>
          </div>
          <div className="hidden md:flex items-center space-x-10 text-slate-400 font-medium">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#security" className="hover:text-white transition-colors">Security</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/login" className="text-slate-300 font-medium hover:text-white transition-colors">Login</Link>
            <Link to="/register" className="gradient-bg px-6 py-2.5 rounded-full font-bold hover:opacity-90 transition-all glow-blue">Open Account</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 overflow-hidden">
        {/* Animated Background Shapes */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse delay-700"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full glass border border-blue-500/30 text-blue-400 text-sm font-medium mb-8 animate-bounce">
            🚀 The Future of Campus Banking
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
            Bank Smarter with <br />
            <span className="gradient-text">Delsu Bank</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Fast. Secure. Built for the Future. Experience the ultimate fintech experience designed for modern students and professionals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/register" className="w-full sm:w-auto px-10 py-4 gradient-bg rounded-2xl font-bold text-lg flex items-center justify-center space-x-2 glow-blue hover:scale-105 transition-all">
              <span>Get Started</span>
              <ArrowRight size={20} />
            </Link>
            <Link to="/login" className="w-full sm:w-auto px-10 py-4 glass rounded-2xl font-bold text-lg border border-slate-700 hover:bg-slate-800 transition-all">
              Login to Portal
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Financial Superpowers</h2>
            <p className="text-slate-400 max-w-xl mx-auto">Everything you need to manage your money, all in one premium interface.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "Spend", desc: "Track every kobo with detailed analytics.", color: "text-blue-400" },
              { icon: PiggyBank, title: "Save", desc: "Automate your savings with ease.", color: "text-green-400" },
              { icon: Smartphone, title: "Utility", desc: "Pay bills, airtime, and data instantly.", color: "text-purple-400" },
              { icon: TrendingUp, title: "Invest", desc: "Grow your wealth with expert portfolios.", color: "text-cyan-400" }
            ].map((feat, i) => (
              <div key={i} className="glass p-8 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all group cursor-default">
                <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${feat.color}`}>
                  <feat.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section id="security" className="py-24">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-block p-3 rounded-2xl bg-blue-600/10 text-blue-500 mb-6">
              <ShieldCheck size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Your security is <br /><span className="text-blue-500">our top priority.</span></h2>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              We use 256-bit encryption, 2FA, and biometric verification to ensure your funds and data are always safe. Bank with total peace of mind.
            </p>
            <ul className="space-y-4">
              {['End-to-end encryption', 'Real-time transaction alerts', 'Biometric login support', 'Instant card freeze'].map((item, i) => (
                <li key={i} className="flex items-center space-x-3">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  </div>
                  <span className="text-slate-300 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 w-full">
            <div className="glass p-1 rounded-[40px] border border-white/10 overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/security/800/600" 
                alt="Security Mockup" 
                className="rounded-[36px] grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-[#080B12]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
            <div className="max-w-sm">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-white font-bold">D</div>
                <span className="text-2xl font-bold">Delsu Bank</span>
              </div>
              <p className="text-slate-500 leading-relaxed mb-8">
                The smart, digital banking experience for the next generation. Empowering you to take control of your financial future.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white cursor-pointer transition-colors"><Globe size={18} /></div>
                <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white cursor-pointer transition-colors"><Smartphone size={18} /></div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
              <div>
                <h4 className="font-bold mb-6">Product</h4>
                <ul className="space-y-4 text-slate-500">
                  <li className="hover:text-blue-500 cursor-pointer">Spending</li>
                  <li className="hover:text-blue-500 cursor-pointer">Savings</li>
                  <li className="hover:text-blue-500 cursor-pointer">Investments</li>
                  <li className="hover:text-blue-500 cursor-pointer">Cards</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6">Support</h4>
                <ul className="space-y-4 text-slate-500">
                  <li className="hover:text-blue-500 cursor-pointer">Help Center</li>
                  <li className="hover:text-blue-500 cursor-pointer">Contact Us</li>
                  <li className="hover:text-blue-500 cursor-pointer">Security</li>
                  <li className="hover:text-blue-500 cursor-pointer">Privacy</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
            <p>© 2026 Delsu Bank. All rights reserved. A school project by Group 4- CSC 401.</p>
            <p>Built with ❤️ by Group 4- CSC 401</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

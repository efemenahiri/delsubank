
import React, { useState } from 'react';
import { Shield, Smartphone, Key, CheckCircle2, QrCode, ArrowLeft, Clipboard, RefreshCw } from 'lucide-react';
import { use2FA } from '../App';
import TwoFactorModal from '../components/TwoFactorModal';

const SecurityPage: React.FC = () => {
  const { is2faEnabled, setIs2faEnabled, recoveryCodes, generateRecoveryCodes } = use2FA();
  const [showSetup, setShowSetup] = useState(false);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleToggle = () => {
    if (!is2faEnabled) {
      setShowSetup(true);
    } else {
      setIs2faEnabled(false);
    }
  };

  const handleVerifySuccess = () => {
    setIs2faEnabled(true);
    generateRecoveryCodes();
    setShowSetup(false);
  };

  const copyCodes = () => {
    navigator.clipboard.writeText(recoveryCodes.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-black">Security Settings</h1>
          <p className="text-slate-400">Manage your account protection and authentication methods.</p>
        </div>
        <div className={`p-3 rounded-2xl ${is2faEnabled ? 'bg-green-500/10 text-green-500' : 'bg-slate-800 text-slate-500'}`}>
          <Shield size={28} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* 2FA Toggle Card */}
          <div className="glass rounded-[40px] p-8 border border-white/10 relative overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                  <Smartphone size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Two-Factor Authentication</h3>
                  <p className="text-sm text-slate-500">Google Authenticator (TOTP)</p>
                </div>
              </div>
              <button 
                onClick={handleToggle}
                className={`relative w-14 h-8 rounded-full transition-all duration-300 ${is2faEnabled ? 'bg-blue-600' : 'bg-slate-800'}`}
              >
                <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${is2faEnabled ? 'translate-x-6' : ''}`}></div>
              </button>
            </div>
            
            <p className="text-slate-400 text-sm leading-relaxed">
              Highly recommended. Protect all sensitive actions like transfers and loan applications with a 6-digit verification code.
            </p>

            {is2faEnabled && (
              <div className="mt-8 flex items-center space-x-2 text-green-500 text-sm font-bold animate-in slide-in-from-top-2">
                <CheckCircle2 size={16} />
                <span>2FA is currently active on your account.</span>
              </div>
            )}
          </div>

          {/* Recovery Codes Section */}
          {is2faEnabled && recoveryCodes.length > 0 && (
            <div className="glass rounded-[40px] p-8 border border-white/10 space-y-6 animate-in slide-in-from-top-4 duration-500">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">Recovery Codes</h3>
                  <p className="text-sm text-slate-500">Store these in a safe place.</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={copyCodes}
                    className="p-3 bg-slate-800 rounded-xl hover:text-blue-500 transition-colors relative"
                    title="Copy to clipboard"
                  >
                    <Clipboard size={18} />
                    {copied && <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-blue-600 text-[10px] px-2 py-1 rounded">Copied!</span>}
                  </button>
                  <button 
                    onClick={generateRecoveryCodes}
                    className="p-3 bg-slate-800 rounded-xl hover:text-blue-500 transition-colors"
                    title="Generate new codes"
                  >
                    <RefreshCw size={18} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {recoveryCodes.map((code, i) => (
                  <div key={i} className="bg-slate-900/50 border border-slate-800 px-4 py-3 rounded-xl font-mono text-sm text-slate-400">
                    {code}
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-slate-600 text-center uppercase tracking-widest font-bold">Each code can only be used once to recover account access.</p>
            </div>
          )}

          {/* Setup Section */}
          {showSetup && (
            <div className="glass rounded-[40px] p-8 border border-blue-500/30 animate-in zoom-in duration-500">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold">Setup Authenticator</h3>
                <button onClick={() => setShowSetup(false)} className="text-slate-500 hover:text-white"><ArrowLeft size={20} /></button>
              </div>

              <div className="flex flex-col md:flex-row gap-10 items-center">
                <div className="w-48 h-48 p-4 bg-white rounded-3xl shrink-0">
                  <div className="w-full h-full bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 relative overflow-hidden">
                    <QrCode size={120} className="text-slate-900" />
                    <div className="absolute inset-0 bg-blue-500/5"></div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Step 1</p>
                    <p className="text-slate-300">Scan the QR code with Google Authenticator or your preferred 2FA app.</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Step 2</p>
                    <div className="flex items-center space-x-3">
                      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 font-mono text-blue-400 text-sm">
                        DSUB-X7K2-9M4L-QW89
                      </div>
                      <button className="p-3 bg-slate-800 rounded-xl hover:text-blue-500 transition-colors">
                        <Key size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setShowVerifyModal(true)}
                className="w-full mt-10 gradient-bg py-5 rounded-2xl font-black text-lg glow-blue hover:opacity-90 active:scale-[0.98] transition-all"
              >
                Verify & Enable
              </button>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="glass p-8 rounded-[40px] border border-white/10">
            <h3 className="text-lg font-bold mb-4">Security Status</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-white/5">
                <span className="text-sm text-slate-400">Account Type</span>
                <span className="text-sm font-bold">Student</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/5">
                <span className="text-sm text-slate-400">Status</span>
                <span className="text-xs px-2 py-1 bg-green-500/10 text-green-500 rounded-full font-bold uppercase">Verified</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-sm text-slate-400">Risk Score</span>
                <span className="text-sm font-bold text-blue-500">Low</span>
              </div>
            </div>
          </div>
          
          <div className="glass p-8 rounded-[40px] border border-white/10">
            <h3 className="text-lg font-bold mb-4">Session Info</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Logged in from: <br />
              <span className="text-white font-medium">Lagos, Nigeria (Chrome / macOS)</span>
            </p>
            <button className="w-full mt-6 py-3 border border-red-500/30 text-red-500 rounded-xl text-xs font-bold hover:bg-red-500 hover:text-white transition-all">
              Sign out all other devices
            </button>
          </div>
        </div>
      </div>

      <TwoFactorModal 
        isOpen={showVerifyModal} 
        onClose={() => setShowVerifyModal(false)} 
        onSuccess={handleVerifySuccess} 
        title="Verify Authenticator"
      />
    </div>
  );
};

export default SecurityPage;

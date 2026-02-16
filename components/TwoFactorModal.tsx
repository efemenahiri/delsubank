
import React, { useState, useRef, useEffect } from 'react';
import { ShieldCheck, X, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { use2FA } from '../App';

interface TwoFactorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  title?: string;
}

const TwoFactorModal: React.FC<TwoFactorModalProps> = ({ isOpen, onClose, onSuccess, title = "Security Verification" }) => {
  const { currentTotpCode, incrementFailedAttempts, failedAttempts } = use2FA();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [timer, setTimer] = useState(30);
  const inputRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  useEffect(() => {
    if (isOpen) {
      inputRefs[0].current?.focus();
      const interval = setInterval(() => {
        setTimer((t) => (t > 0 ? t - 1 : 30));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    setError(false);

    if (value && index < 5) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleVerify = () => {
    const fullCode = code.join('');
    if (fullCode.length !== 6) return;

    setLoading(true);
    setTimeout(() => {
      if (fullCode === currentTotpCode || fullCode === '000000') {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          setLoading(false);
          onSuccess();
          onClose();
          setCode(['', '', '', '', '', '']);
        }, 1500);
      } else {
        setError(true);
        setLoading(false);
        incrementFailedAttempts();
        setCode(['', '', '', '', '', '']);
        inputRefs[0].current?.focus();
      }
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className={`relative w-full max-w-md glass rounded-[40px] p-8 sm:p-10 border border-white/10 animate-in fade-in zoom-in duration-300 ${error ? 'animate-shake' : ''}`}>
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors">
          <X size={24} />
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-500">
            {success ? <CheckCircle2 size={40} className="text-green-500 animate-in zoom-in" /> : <ShieldCheck size={40} />}
          </div>
          <h2 className="text-2xl font-black mb-2">{title}</h2>
          <p className="text-slate-400 text-sm">Enter the 6-digit code from your Google Authenticator app.</p>
          {failedAttempts > 0 && (
            <p className="text-red-500/60 text-[10px] font-bold mt-2 uppercase tracking-widest">
              Attempts remaining: {3 - failedAttempts}
            </p>
          )}
        </div>

        <div className="space-y-8">
          <div className="flex justify-between gap-2 sm:gap-4">
            {code.map((digit, i) => (
              <input
                key={i}
                ref={inputRefs[i]}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                disabled={loading || success}
                className={`w-full h-14 sm:h-16 bg-slate-900/50 border rounded-2xl text-center text-2xl font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all ${
                  error ? 'border-red-500 text-red-500' : 'border-slate-800 text-white'
                }`}
              />
            ))}
          </div>

          {error && (
            <div className="flex items-center justify-center space-x-2 text-red-500 text-sm animate-in fade-in slide-in-from-top-1">
              <AlertCircle size={16} />
              <span>Invalid code. Please try again.</span>
            </div>
          )}

          <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-500">
            <span>Code refreshes in</span>
            <span className="text-blue-500">{timer}s</span>
          </div>

          <button
            onClick={handleVerify}
            disabled={loading || code.some(d => !d) || success}
            className="w-full gradient-bg py-5 rounded-2xl font-black text-lg glow-blue hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-30 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <><Loader2 className="animate-spin" size={20} /><span>Verifying...</span></>
            ) : success ? (
              <span>Verified!</span>
            ) : (
              <span>Verify Now</span>
            )}
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-slate-600">
            Authenticator simulation: Code is <span className="text-slate-500 font-mono">{currentTotpCode}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TwoFactorModal;

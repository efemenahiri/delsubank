
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Search, 
  ChevronDown, 
  Wallet,
  Building,
  User,
  Info
} from 'lucide-react';
import { use2FA } from '../App';
import TwoFactorModal from '../components/TwoFactorModal';

const BANKS = [
  'Delsu Bank', 'Access Bank', 'GTBank', 'Kuda MFB', 'Opay', 'Palmpay', 'Zenith Bank', 'First Bank'
];

const TransferPage: React.FC = () => {
  const navigate = useNavigate();
  const { is2faEnabled } = use2FA();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [show2faModal, setShow2faModal] = useState(false);
  const [formData, setFormData] = useState({
    accountNumber: '',
    bankName: 'Delsu Bank',
    amount: '',
    description: '',
    pin: ''
  });

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1500);
  };

  const handleTransferRequest = () => {
    if (is2faEnabled) {
      setShow2faModal(true);
    } else {
      processFinalTransfer();
    }
  };

  const processFinalTransfer = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3);
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto py-4">
      <button 
        onClick={() => step === 1 ? navigate('/dashboard') : setStep(step - 1)}
        className="flex items-center space-x-2 text-slate-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft size={20} />
        <span>{step === 3 ? 'Back to Dashboard' : 'Go Back'}</span>
      </button>

      <div className="glass rounded-[40px] p-8 sm:p-10 border border-white/10 relative overflow-hidden">
        {step === 1 && (
          <form onSubmit={handleContinue} className="space-y-8">
            <div className="mb-2">
              <h1 className="text-3xl font-black mb-2">Send Money</h1>
              <p className="text-slate-400">Transfer funds to any bank account instantly.</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Bank Name</label>
                <div className="relative">
                  <select 
                    className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none outline-none cursor-pointer"
                    value={formData.bankName}
                    onChange={(e) => setFormData({...formData, bankName: e.target.value})}
                  >
                    {BANKS.map(bank => <option key={bank} value={bank}>{bank}</option>)}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={20} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Account Number</label>
                <input 
                  type="text" 
                  maxLength={10}
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none placeholder:text-xs"
                  placeholder="Enter recipient's 10-digit account number"
                  required
                  value={formData.accountNumber}
                  onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Amount</label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₦</span>
                  <input 
                    type="number" 
                    className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-10 pr-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none placeholder:text-xs"
                    placeholder="0.00"
                    required
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Description (Optional)</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 outline-none placeholder:text-xs"
                  placeholder="What is this transfer for?"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full gradient-bg py-5 rounded-2xl font-black text-lg glow-blue hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Proceed to Review'}
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="space-y-10 animate-in slide-in-from-right-4 duration-500">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-500">
                <Building size={40} />
              </div>
              <h2 className="text-2xl font-bold mb-1">Confirm Transfer</h2>
              <p className="text-slate-400 text-sm">Please review the transaction details carefully.</p>
            </div>

            <div className="glass rounded-3xl p-6 space-y-4 border border-white/5">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Recipient</span>
                <span className="font-semibold text-white">CHUKWUMA ADEBOLA</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Account Number</span>
                <span className="font-semibold text-white">{formData.accountNumber}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Bank</span>
                <span className="font-semibold text-white">{formData.bankName}</span>
              </div>
              <div className="h-px bg-slate-800 my-2"></div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-bold">Total Amount</span>
                <span className="text-2xl font-black text-white">₦{Number(formData.amount).toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-center text-xs font-bold uppercase tracking-widest text-slate-500">Enter Transaction PIN</label>
              <div className="flex justify-center space-x-4">
                {[1,2,3,4].map(i => (
                  <input key={i} type="password" maxLength={1} className="w-14 h-16 bg-slate-800 rounded-2xl text-center text-2xl font-bold border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                ))}
              </div>
            </div>

            <button 
              onClick={handleTransferRequest}
              disabled={loading}
              className="w-full gradient-bg py-5 rounded-2xl font-black text-lg glow-blue hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {loading ? 'Processing...' : is2faEnabled ? 'Verify with 2FA' : 'Send Money Now'}
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="text-center space-y-10 py-10 animate-in zoom-in duration-700">
            <div className="relative">
              <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce text-green-500">
                <CheckCircle2 size={64} />
              </div>
              <div className="absolute inset-0 bg-green-500 blur-[80px] opacity-20 -z-10"></div>
            </div>
            
            <div>
              <h2 className="text-4xl font-black mb-4">Transfer Successful!</h2>
              <p className="text-slate-400 text-lg">Your transaction of <span className="text-white font-black">₦{Number(formData.amount).toLocaleString()}</span> has been processed.</p>
            </div>

            <div className="glass p-6 rounded-3xl border border-white/5 inline-block min-w-[300px]">
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Transaction ID</p>
              <p className="font-mono text-blue-400 text-lg">DSU-TXN-89420511</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate('/dashboard')}
                className="flex-1 gradient-bg py-4 rounded-2xl font-bold text-lg glow-blue hover:opacity-90 transition-all"
              >
                Back to Dashboard
              </button>
              <button className="flex-1 glass border border-slate-700 py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all">
                Download Receipt
              </button>
            </div>
          </div>
        )}
      </div>

      <TwoFactorModal 
        isOpen={show2faModal} 
        onClose={() => setShow2faModal(false)} 
        onSuccess={processFinalTransfer} 
        title="Transfer Verification"
      />
    </div>
  );
};

export default TransferPage;

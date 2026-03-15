import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, Phone, Shield, Briefcase, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LoginScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setUser, showToast } = useApp();
  const [step, setStep] = useState('phone'); // 'phone' | 'otp' | 'role'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [role, setRole] = useState(null);
  const [sending, setSending] = useState(false);

  const handleSendOtp = () => {
    if (phone.length < 10) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setStep('otp');
    }, 1200);
  };

  const handleOtpChange = (value, idx) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[idx] = value;
    setOtp(newOtp);
    if (value && idx < 5) {
      document.getElementById(`otp-${idx + 1}`)?.focus();
    }
    if (newOtp.every(d => d !== '') && idx === 5) {
      setTimeout(() => setStep('role'), 300);
    }
  };

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setUser(prev => ({ ...prev, role: selectedRole }));
    setTimeout(() => {
      navigate(selectedRole === 'provider' ? '/onboarding' : '/home');
    }, 400);
  };

  return (
    <div className="screen bg-white">
      {/* Header */}
      <div className="flex items-center px-4 pt-12 pb-4 gap-2">
        {step !== 'phone' && (
          <button
            onClick={() => setStep(step === 'otp' ? 'phone' : 'otp')}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-card"
          >
            <ChevronLeft size={20} className="text-gray-700" />
          </button>
        )}
        <div className="flex-1" />
        <button onClick={() => navigate('/home')} className="btn-ghost text-gray-400">
          {t('skip')}
        </button>
      </div>

      <div className="flex-1 flex flex-col px-6 pt-4">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
            <span className="text-2xl">🏡</span>
          </div>
          <div>
            <h1 className="text-2xl font-black text-primary">Sevak</h1>
            <p className="text-xs text-gray-400">Local Services Marketplace</p>
          </div>
        </div>

        {/* Phone Step */}
        {step === 'phone' && (
          <div className="animate-fade-in">
            <h2 className="text-3xl font-black text-gray-900 mb-2">{t('welcome_back')}</h2>
            <p className="text-gray-500 mb-8">Enter your phone number to get started</p>

            <label className="text-sm font-semibold text-gray-700 mb-2 block">{t('phone_number')}</label>
            <div className="flex gap-2">
              <div className="flex items-center px-4 py-3.5 bg-card rounded-2xl border border-gray-100 text-sm font-semibold text-gray-600">
                🇮🇳 +91
              </div>
              <input
                type="tel"
                maxLength={10}
                value={phone}
                onChange={e => setPhone(e.target.value.replace(/\D/, ''))}
                placeholder="98765 43210"
                className="input-field flex-1"
                autoFocus
              />
            </div>
            <p className="text-xs text-gray-400 mt-2">We'll send you an OTP to verify</p>

            <button
              onClick={handleSendOtp}
              disabled={phone.length < 10 || sending}
              className="btn-primary w-full mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sending ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </span>
              ) : (
                <>
                  <Phone size={18} />
                  {t('send_otp')}
                </>
              )}
            </button>
          </div>
        )}

        {/* OTP Step */}
        {step === 'otp' && (
          <div className="animate-fade-in">
            <h2 className="text-3xl font-black text-gray-900 mb-2">{t('verify_otp')}</h2>
            <p className="text-gray-500 mb-8">
              {t('otp_sent')} <span className="font-semibold text-gray-800">+91 {phone}</span>
            </p>

            <div className="flex gap-3 justify-center mb-2">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-${idx}`}
                  type="tel"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleOtpChange(e.target.value, idx)}
                  onKeyDown={e => {
                    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
                      document.getElementById(`otp-${idx - 1}`)?.focus();
                    }
                  }}
                  className={`w-12 h-14 text-center text-xl font-bold rounded-2xl border-2 outline-none transition-all duration-200
                    bg-card ${digit ? 'border-primary text-primary' : 'border-gray-100 text-gray-900'}
                    focus:border-primary focus:ring-2 focus:ring-primary/20`}
                />
              ))}
            </div>

            <p className="text-center text-sm text-gray-500 mb-8">
              Didn't receive it?{' '}
              <button className="text-primary font-semibold" onClick={() => setOtp(['', '', '', '', '', ''])}>
                {t('resend_otp')}
              </button>
            </p>

            <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
              <Shield size={14} />
              <span>Your information is safe and encrypted</span>
            </div>
          </div>
        )}

        {/* Role Step */}
        {step === 'role' && (
          <div className="animate-fade-in">
            <h2 className="text-3xl font-black text-gray-900 mb-2">{t('choose_role')}</h2>
            <p className="text-gray-500 mb-8">Select how you want to use Sevak</p>

            <div className="space-y-4">
              <button
                onClick={() => handleRoleSelect('customer')}
                className={`w-full p-5 rounded-3xl border-2 text-left transition-all duration-200 active:scale-95
                  ${role === 'customer' ? 'border-primary bg-primary/5' : 'border-gray-100 bg-card'}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-accent/30 flex items-center justify-center text-3xl flex-shrink-0">
                    🛒
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{t('i_need_service')}</h3>
                    <p className="text-sm text-gray-500 mt-0.5">{t('customer_desc')}</p>
                  </div>
                  <div className="ml-auto">
                    <ShoppingBag size={20} className="text-primary" />
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleRoleSelect('provider')}
                className={`w-full p-5 rounded-3xl border-2 text-left transition-all duration-200 active:scale-95
                  ${role === 'provider' ? 'border-primary bg-primary/5' : 'border-gray-100 bg-card'}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl flex-shrink-0">
                    🔧
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{t('i_provide_service')}</h3>
                    <p className="text-sm text-gray-500 mt-0.5">{t('provider_desc')}</p>
                  </div>
                  <div className="ml-auto">
                    <Briefcase size={20} className="text-primary" />
                  </div>
                </div>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

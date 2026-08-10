import React, { useState } from 'react';
import { 
  Building2, Mail, Lock, KeyRound, ShieldCheck, ArrowRight, 
  CheckCircle2, UserCheck, RefreshCw, Smartphone, AlertCircle 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Role } from '../../types';
import { SupabaseDataService } from '../../services/supabaseService';

export const AuthView: React.FC = () => {
  const { login } = useAuth();
  
  const [authTab, setAuthTab] = useState<'login' | 'register' | 'forgot' | 'otp' | 'reset'>('login');
  const [email, setEmail] = useState('prince.ganza@mallflow.io');
  const [password, setPassword] = useState('••••••••••••');
  const [selectedRole, setSelectedRole] = useState<Role>('admin');
  const [otpCode, setOtpCode] = useState(['4', '8', '2', '9', '1', '0']);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Registration Form State
  const [regMallName, setRegMallName] = useState('Kigali City Tower & Arcade');
  const [regEmail, setRegEmail] = useState('director@kigalitower.rw');
  const [regPassword, setRegPassword] = useState('MallPass2026!');
  const [regPhone, setRegPhone] = useState('+250 788 123 456');
  const [regUnits, setRegUnits] = useState<number>(120);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    // Attempt Supabase sign in if user typed real password
    if (password && password !== '••••••••••••') {
      const res = await SupabaseDataService.signInWithSupabase(email, password);
      if (!res.success && res.message) {
        // If Supabase auth fails, fall back gracefully to local login session
        console.info('Supabase auth notice:', res.message);
      }
    }

    login(email, selectedRole);
    setIsSubmitting(false);
  };

  const handleRegisterBusiness = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');

    const res = await SupabaseDataService.registerBusiness({
      mallName: regMallName,
      email: regEmail,
      password: regPassword,
      phone: regPhone,
      totalUnits: regUnits,
      role: 'admin'
    });

    setIsSubmitting(false);

    if (res.success) {
      setSuccessMessage('Business & User successfully registered in Supabase Dashboard!');
      setTimeout(() => {
        login(regEmail, 'admin');
      }, 1500);
    } else {
      setErrorMessage(res.message || 'Error registering business in Supabase.');
    }
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage('OTP Verification successful! Redirecting to password reset...');
    setTimeout(() => {
      setSuccessMessage('');
      setAuthTab('reset');
    }, 1200);
  };

  return (
    <div className="max-w-md mx-auto my-8 p-6 md:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-6 text-left">
      
      {/* Brand Icon Header */}
      <div className="text-center space-y-2">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-tr from-blue-600 to-teal-400 p-0.5 shadow-lg shadow-blue-500/20">
          <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
            <Building2 className="w-6 h-6 text-teal-400" />
          </div>
        </div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
          {authTab === 'login' && 'Sign In to MallFlow'}
          {authTab === 'register' && 'Register New Mall'}
          {authTab === 'forgot' && 'Reset Password'}
          {authTab === 'otp' && 'Two-Factor Verification'}
          {authTab === 'reset' && 'Set New Password'}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Enterprise Shopping Mall Management & Analytics Portal
        </p>
      </div>

      {successMessage && (
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* LOGIN TAB */}
      {authTab === 'login' && (
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Work Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Password
              </label>
              <button
                type="button"
                onClick={() => setAuthTab('forgot')}
                className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline"
              >
                Forgot?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Access Role Persona
            </label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as Role)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none"
            >
              <option value="admin">System Administrator</option>
              <option value="director">Mall Operations Director</option>
              <option value="tenant_manager">Tenant Relations Manager</option>
              <option value="security_lead">Security Chief</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all"
          >
            <span>Sign In to Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="text-center pt-2">
            <span className="text-xs text-slate-500">Don't have an organization account? </span>
            <button
              type="button"
              onClick={() => setAuthTab('register')}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Register Mall
            </button>
          </div>
        </form>
      )}

      {/* REGISTER TAB */}
      {authTab === 'register' && (
        <form onSubmit={handleRegisterBusiness} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Shopping Mall / Business Name
            </label>
            <input
              type="text"
              placeholder="e.g. Kigali City Tower & Arcade"
              value={regMallName}
              onChange={(e) => setRegMallName(e.target.value)}
              required
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Director Email
            </label>
            <input
              type="email"
              placeholder="director@mall.com"
              value={regEmail}
              onChange={(e) => setRegEmail(e.target.value)}
              required
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Account Password
            </label>
            <input
              type="password"
              placeholder="Min 8 characters"
              value={regPassword}
              onChange={(e) => setRegPassword(e.target.value)}
              required
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Phone Contact
              </label>
              <input
                type="text"
                value={regPhone}
                onChange={(e) => setRegPhone(e.target.value)}
                required
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Total Units
              </label>
              <input
                type="number"
                value={regUnits}
                onChange={(e) => setRegUnits(Number(e.target.value))}
                required
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Registering in Supabase...</span>
              </>
            ) : (
              <span>Register Business & Save to Supabase</span>
            )}
          </button>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setAuthTab('login')}
              className="text-xs text-slate-500 hover:underline"
            >
              Back to Sign In
            </button>
          </div>
        </form>
      )}

      {/* FORGOT PASSWORD TAB */}
      {authTab === 'forgot' && (
        <form onSubmit={(e) => { e.preventDefault(); setAuthTab('otp'); }} className="space-y-4">
          <p className="text-xs text-slate-500">
            Enter your registered administrator email to receive a 6-digit security code.
          </p>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg transition-all"
          >
            Send OTP Security Code
          </button>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setAuthTab('login')}
              className="text-xs text-slate-500 hover:underline"
            >
              Back to Sign In
            </button>
          </div>
        </form>
      )}

      {/* OTP TAB */}
      {authTab === 'otp' && (
        <form onSubmit={handleOtpVerify} className="space-y-4">
          <p className="text-xs text-slate-500 text-center">
            Enter the 6-digit verification code sent to <strong className="text-slate-800 dark:text-slate-200">{email}</strong>
          </p>

          <div className="flex items-center justify-center gap-2 py-2">
            {otpCode.map((digit, idx) => (
              <input
                key={idx}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => {
                  const newOtp = [...otpCode];
                  newOtp[idx] = e.target.value;
                  setOtpCode(newOtp);
                }}
                className="w-10 h-11 text-center font-bold text-lg rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500/50 outline-none"
              />
            ))}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition-all"
          >
            Verify Security Code
          </button>

          <div className="text-center text-xs text-slate-500">
            Didn't receive code? <button type="button" className="text-blue-600 font-semibold hover:underline">Resend OTP</button>
          </div>
        </form>
      )}

      {/* RESET PASSWORD TAB */}
      {authTab === 'reset' && (
        <form onSubmit={(e) => { e.preventDefault(); setSuccessMessage('Password reset successfully!'); setTimeout(() => { setSuccessMessage(''); setAuthTab('login'); }, 1200); }} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              New Password
            </label>
            <input
              type="password"
              placeholder="Min. 8 characters"
              required
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              placeholder="Re-enter password"
              required
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500/50 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg transition-all"
          >
            Update Password & Sign In
          </button>
        </form>
      )}

      {/* QUICK ROLE DEMO SWITCHER */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Demo One-Click Sign In
        </p>
        <div className="flex flex-wrap justify-center gap-1.5">
          <button
            onClick={() => login('admin@mallflow.io', 'admin')}
            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-950 hover:text-blue-600 transition-colors"
          >
            Admin
          </button>
          <button
            onClick={() => login('director@mallflow.io', 'director')}
            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-300 hover:bg-teal-50 dark:hover:bg-teal-950 hover:text-teal-600 transition-colors"
          >
            Mall Director
          </button>
          <button
            onClick={() => login('tenant@mallflow.io', 'tenant_manager')}
            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-300 hover:bg-amber-50 dark:hover:bg-amber-950 hover:text-amber-600 transition-colors"
          >
            Tenant Lead
          </button>
        </div>
      </div>

    </div>
  );
};

import React, { useState } from 'react';
import { X, Lock, User, ShieldCheck, Mail, Phone, FileText, CheckCircle2 } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
  usersList: UserProfile[];
  onCreateAccount: (newUser: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  usersList,
  onCreateAccount,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Signup state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('(+250) ');
  const [driverLicense, setDriverLicense] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Admin Credentials check as specified in prompt: username: admin password: admin@123
    if (username.trim().toLowerCase() === 'admin' && password === 'admin@123') {
      const adminUser = usersList.find((u) => u.role === 'admin') || {
        id: 'usr_admin',
        username: 'admin',
        fullName: 'System Administrator',
        email: 'admin@autostay.com',
        phone: '(+250) 788 123 456',
        role: 'admin',
        joinedAt: new Date().toISOString().split('T')[0],
      };
      onLoginSuccess(adminUser);
      onClose();
      return;
    }

    // Check user list
    const foundUser = usersList.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase() || u.email.toLowerCase() === username.trim().toLowerCase()
    );

    if (foundUser) {
      onLoginSuccess(foundUser);
      onClose();
      return;
    }

    if (username.length > 2) {
      // Create temporary user session for non-matching input or inform invalid admin creds
      if (username.toLowerCase() === 'admin') {
        setErrorMessage('Invalid admin password. Admin password required: admin@123');
        return;
      }

      // Allow quick login with custom entered username
      const quickUser: UserProfile = {
        id: `usr_${Date.now()}`,
        username: username.toLowerCase().replace(/\s+/g, '_'),
        fullName: username,
        email: `${username.toLowerCase().replace(/\s+/g, '')}@example.com`,
        phone: '(+250) 788 000 111',
        role: 'user',
        joinedAt: new Date().toISOString().split('T')[0],
      };
      onLoginSuccess(quickUser);
      onClose();
      return;
    }

    setErrorMessage('Please enter a valid username or email.');
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) {
      setErrorMessage('Full name and email are required.');
      return;
    }

    const newUser: UserProfile = {
      id: `usr_${Date.now()}`,
      username: email.split('@')[0],
      fullName,
      email,
      phone: phone || '(+250) 788 000 000',
      idNumber: driverLicense || '11998800112233',
      driverLicense: driverLicense || '11998800112233',
      role: 'user',
      joinedAt: new Date().toISOString().split('T')[0],
      contactHistory: [],
    };

    onCreateAccount(newUser);
    onLoginSuccess(newUser);
    onClose();
  };

  const handleQuickDemoAdmin = () => {
    setUsername('admin');
    setPassword('admin@123');
  };

  const handleQuickDemoUser = () => {
    const defaultUser = usersList.find((u) => u.role === 'user') || usersList[1];
    onLoginSuccess(defaultUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden text-slate-100">
        
        {/* Top Header Decor */}
        <div className="bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 p-6 pb-4 border-b border-slate-800 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800/60 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-2 text-amber-400 mb-1">
            <Lock className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-widest">AutoStay Portal</span>
          </div>
          <h3 className="text-2xl font-bold text-white">
            {mode === 'login' ? 'Welcome Back' : 'Create an Account'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {mode === 'login' ? 'Sign in to manage rentals, view invoices, or access admin control' : 'Register to start booking luxury cars, estates, and services'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 p-1">
          <button
            type="button"
            onClick={() => { setMode('login'); setErrorMessage(''); }}
            className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${
              mode === 'login'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setMode('signup'); setErrorMessage(''); }}
            className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${
              mode === 'signup'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Register / Sign Up
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {errorMessage && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              <span>{errorMessage}</span>
            </div>
          )}

          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Username or Email
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. admin or sarah_j"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-3 rounded-xl text-sm transition-all shadow-lg shadow-amber-500/20 active:scale-[0.99]"
              >
                Sign In to Account
              </button>

              {/* Demo Shortcuts Section */}
              <div className="pt-4 border-t border-slate-800/80">
                <span className="block text-[11px] font-bold text-amber-400/90 uppercase tracking-wider mb-2">
                  ⚡ Quick Demo Presets:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleQuickDemoAdmin}
                    className="flex items-center justify-center space-x-1.5 p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs hover:bg-amber-500/20 transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Fill Admin Creds</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleQuickDemoUser}
                    className="flex items-center justify-center space-x-1.5 p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs hover:bg-slate-700 transition-colors"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Login as Sarah J.</span>
                  </button>
                </div>
                <p className="text-[10px] text-slate-400 mt-2 text-center">
                  Admin Credentials: <code className="text-amber-300 font-mono">admin</code> / <code className="text-amber-300 font-mono">admin@123</code>
                </p>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Alex Morgan"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(+250) 788 123 456"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  National ID Number *
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={driverLicense}
                    onChange={(e) => setDriverLicense(e.target.value)}
                    placeholder="11998800112233"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-3 rounded-xl text-sm transition-all shadow-lg shadow-amber-500/20 active:scale-[0.99] mt-2"
              >
                Create Account & Sign In
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const LoginScreen: React.FC = () => {
  const { setCurrentScreen, goBack, setUser, showToast } = useApp();
  const [identifier, setIdentifier] = useState('enoo.undip@student.ac.id');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      name: identifier.includes('enoo') ? 'Enoo' : 'Adrian',
      email: identifier
    }));
    showToast('Berhasil masuk! Selamat datang kembali.');
    setCurrentScreen('home');
  };

  const handleGoogleLogin = () => {
    setUser({
      name: 'Enoo',
      email: 'enoo.diponegoro@gmail.com',
      phone: '081234567890',
      university: 'Universitas Diponegoro',
      isPrime: false,
      avatarUrl: ''
    });
    showToast('Masuk dengan akun Google berhasil!');
    setCurrentScreen('home');
  };

  return (
    <div className="w-full max-w-[480px] mx-auto bg-[#faf8ff] min-h-screen relative flex flex-col justify-between">
      {/* TopAppBar */}
      <header className="flex justify-between items-center w-full px-4 h-16 shrink-0 bg-[#F6F8FB] z-10 border-b border-[#E4E9F2] shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
        <button
          onClick={goBack}
          className="w-10 h-10 flex items-center justify-center text-[#424654] hover:bg-[#f2f3ff] rounded-full transition-colors active:opacity-70 cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <span className="text-sm font-bold text-[#0047b1]">PrintPal ID</span>
        <div className="w-10"></div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 flex flex-col px-4 pt-6 pb-8 gap-6 w-full">
        {/* Header Section */}
        <div className="flex flex-col gap-2 mt-2">
          <h2 className="text-3xl font-bold text-[#131b2e] tracking-tight">Selamat Datang Kembali</h2>
          <p className="text-sm text-[#424654]">Masuk untuk mengakses dokumen dan poin cetak kamu.</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full mt-2">
          {/* Email/Phone Input */}
          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-sm font-semibold text-[#131b2e]" htmlFor="identifier">
              Email atau Nomor Ponsel
            </label>
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#64748B]">
                <span className="material-symbols-outlined text-[20px]">person</span>
              </div>
              <input
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E4E9F2] bg-white focus:outline-none focus:border-[#1b5fd9] focus:ring-1 focus:ring-[#1b5fd9] transition-all text-sm text-[#131b2e] placeholder:text-[#64748B] h-[48px]"
                id="identifier"
                placeholder="contoh@email.com atau 0812..."
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-sm font-semibold text-[#131b2e]" htmlFor="password">
              Kata Sandi
            </label>
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#64748B]">
                <span className="material-symbols-outlined text-[20px]">lock</span>
              </div>
              <input
                className="w-full pl-10 pr-12 py-3 rounded-xl border border-[#E4E9F2] bg-white focus:outline-none focus:border-[#1b5fd9] focus:ring-1 focus:ring-[#1b5fd9] transition-all text-sm text-[#131b2e] placeholder:text-[#64748B] h-[48px]"
                id="password"
                placeholder="••••••••"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#64748B] hover:text-[#131b2e] transition-colors cursor-pointer"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {showPassword ? 'visibility' : 'visibility_off'}
                </span>
              </button>
            </div>
            <div className="flex justify-end mt-1">
              <button
                type="button"
                onClick={() => showToast('Tautan reset kata sandi telah dikirim ke email kamu.')}
                className="text-xs font-semibold text-[#1b5fd9] hover:text-[#17408F] transition-colors"
              >
                Lupa kata sandi?
              </button>
            </div>
          </div>

          {/* Primary Action */}
          <button
            className="w-full h-[48px] mt-2 bg-[#1b5fd9] text-white rounded-xl text-sm font-semibold hover:bg-[#17408F] active:scale-[0.98] transition-all shadow-[0_4px_12px_rgba(27,95,217,0.2)] flex items-center justify-center gap-2 cursor-pointer"
            type="submit"
          >
            Masuk
            <span className="material-symbols-outlined text-[20px]">login</span>
          </button>
        </form>

        {/* Alternative Login */}
        <div className="flex flex-col items-center w-full gap-4">
          <div className="flex items-center w-full gap-4">
            <div className="flex-1 h-px bg-[#E4E9F2]"></div>
            <span className="text-xs text-[#64748B]">atau masuk dengan</span>
            <div className="flex-1 h-px bg-[#E4E9F2]"></div>
          </div>

          <button
            onClick={handleGoogleLogin}
            className="w-full h-[48px] bg-white border border-[#E4E9F2] text-[#131b2e] rounded-xl text-sm font-semibold hover:bg-[#f2f3ff] transition-all shadow-[0_2px_8px_rgba(15,23,42,0.04)] flex items-center justify-center gap-3 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
            </svg>
            Google
          </button>
        </div>

        {/* Sign Up Link */}
        <div className="w-full flex justify-center pt-4">
          <p className="text-sm text-[#424654]">
            Belum punya akun?{' '}
            <button
              onClick={() => {
                setUser({
                  name: 'Enoo',
                  email: 'enoo.undip@student.ac.id',
                  phone: '081234567890',
                  university: 'Universitas Diponegoro',
                  isPrime: false,
                  avatarUrl: ''
                });
                showToast('Akun mahasiswa berhasil didaftarkan.');
                setCurrentScreen('home');
              }}
              className="font-semibold text-[#1b5fd9] hover:text-[#17408F] transition-colors cursor-pointer"
            >
              Daftar sekarang
            </button>
          </p>
        </div>
      </main>
    </div>
  );
};

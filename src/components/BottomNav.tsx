import React from 'react';
import { useApp } from '../context/AppContext';
import { ScreenType } from '../types';

export const BottomNav: React.FC = () => {
  const { currentScreen, setCurrentScreen } = useApp();

  const isNavVisible = ['home', 'upload', 'points', 'history', 'impact', 'recycle-scan'].includes(currentScreen);

  if (!isNavVisible) return null;

  const isHome = currentScreen === 'home';
  const isCetak = ['upload', 'settings', 'ai-checker', 'summary'].includes(currentScreen);
  const isPoin = ['points', 'impact', 'recycle-intro', 'recycle-scan', 'recycle-success'].includes(currentScreen);
  const isRiwayat = currentScreen === 'history';

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-[#ffffff] border-t border-[#E4E9F2] shadow-[0_-2px_10px_rgba(0,0,0,0.05)] pb-[env(safe-area-inset-bottom,8px)]">
      <div className="flex justify-around items-center w-full px-2 max-w-md mx-auto h-16 pt-1">
        {/* Beranda */}
        <button
          onClick={() => setCurrentScreen('home')}
          className="flex flex-col items-center justify-center w-16 group cursor-pointer"
        >
          {isHome ? (
            <div className="bg-[#E8F0FE] text-[#1b5fd9] rounded-full px-5 py-1 mb-1 transition-transform flex items-center justify-center">
              <span className="material-symbols-outlined fill text-[22px]">home</span>
            </div>
          ) : (
            <span className="material-symbols-outlined text-[#424654] group-hover:text-[#0047b1] mb-1 transition-transform group-active:scale-90 text-[22px]">
              home
            </span>
          )}
          <span
            className={`text-[11px] ${
              isHome ? 'font-bold text-[#0047b1]' : 'font-medium text-[#424654]'
            }`}
          >
            Beranda
          </span>
        </button>

        {/* Cetak */}
        <button
          onClick={() => setCurrentScreen('upload')}
          className="flex flex-col items-center justify-center w-16 group cursor-pointer"
        >
          {isCetak ? (
            <div className="bg-[#E8F0FE] text-[#1b5fd9] rounded-full px-5 py-1 mb-1 transition-transform flex items-center justify-center">
              <span className="material-symbols-outlined fill text-[22px]">print</span>
            </div>
          ) : (
            <span className="material-symbols-outlined text-[#424654] group-hover:text-[#0047b1] mb-1 transition-transform group-active:scale-90 text-[22px]">
              print
            </span>
          )}
          <span
            className={`text-[11px] ${
              isCetak ? 'font-bold text-[#0047b1]' : 'font-medium text-[#424654]'
            }`}
          >
            Cetak
          </span>
        </button>

        {/* Poin */}
        <button
          onClick={() => setCurrentScreen('points')}
          className="flex flex-col items-center justify-center w-16 group cursor-pointer"
        >
          {isPoin ? (
            <div className="bg-[#E8F0FE] text-[#1b5fd9] rounded-full px-5 py-1 mb-1 transition-transform flex items-center justify-center">
              <span className="material-symbols-outlined fill text-[22px]">monetization_on</span>
            </div>
          ) : (
            <span className="material-symbols-outlined text-[#424654] group-hover:text-[#0047b1] mb-1 transition-transform group-active:scale-90 text-[22px]">
              monetization_on
            </span>
          )}
          <span
            className={`text-[11px] ${
              isPoin ? 'font-bold text-[#0047b1]' : 'font-medium text-[#424654]'
            }`}
          >
            Poin
          </span>
        </button>

        {/* Riwayat */}
        <button
          onClick={() => setCurrentScreen('history')}
          className="flex flex-col items-center justify-center w-16 group cursor-pointer"
        >
          {isRiwayat ? (
            <div className="bg-[#E8F0FE] text-[#1b5fd9] rounded-full px-5 py-1 mb-1 transition-transform flex items-center justify-center">
              <span className="material-symbols-outlined fill text-[22px]">history</span>
            </div>
          ) : (
            <span className="material-symbols-outlined text-[#424654] group-hover:text-[#0047b1] mb-1 transition-transform group-active:scale-90 text-[22px]">
              history
            </span>
          )}
          <span
            className={`text-[11px] ${
              isRiwayat ? 'font-bold text-[#0047b1]' : 'font-medium text-[#424654]'
            }`}
          >
            Riwayat
          </span>
        </button>
      </div>
    </nav>
  );
};

import React from 'react';
import { useApp } from '../context/AppContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[110] bg-[#131b2e] text-white px-4 py-2.5 rounded-2xl shadow-2xl border border-slate-700 text-xs font-semibold flex items-center gap-2 max-w-[90vw] animate-in fade-in slide-in-from-top-4 duration-150">
      <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
      <span>{toastMessage}</span>
    </div>
  );
};

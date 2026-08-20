import React from 'react';
import { useApp } from '../context/AppContext';

export const NotificationModal: React.FC = () => {
  const { isNotificationOpen, setIsNotificationOpen, notifications, markNotificationRead, navigateTo } = useApp();

  if (!isNotificationOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 pt-16">
      <div className="bg-white rounded-2xl w-full max-w-md border border-[#E4E9F2] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-150">
        <div className="p-4 border-b border-[#E4E9F2] flex items-center justify-between bg-[#FAF8FF]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0047b1]">notifications</span>
            <h3 className="font-bold text-base text-[#131b2e]">Notifikasi</h3>
          </div>
          <button
            onClick={() => setIsNotificationOpen(false)}
            className="w-8 h-8 rounded-full hover:bg-slate-200 flex items-center justify-center text-slate-500"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto divide-y divide-slate-100">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-slate-400">
              <span className="material-symbols-outlined text-4xl mb-2 text-slate-300">notifications_off</span>
              <p className="text-sm">Tidak ada notifikasi baru</p>
            </div>
          ) : (
            notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => {
                  markNotificationRead(notif.id);
                  if (notif.id === 'notif-1') {
                    setIsNotificationOpen(false);
                    navigateTo('history');
                  }
                }}
                className={`p-4 hover:bg-slate-50 transition-colors cursor-pointer flex gap-3 ${
                  !notif.read ? 'bg-blue-50/50' : ''
                }`}
              >
                <div
                  className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${
                    !notif.read ? 'bg-[#0047b1]' : 'bg-transparent'
                  }`}
                ></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-sm text-[#131b2e]">{notif.title}</h4>
                    <span className="text-[11px] text-slate-400">{notif.time}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{notif.desc}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
          <button
            onClick={() => setIsNotificationOpen(false)}
            className="text-xs font-semibold text-[#0047b1] hover:underline"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

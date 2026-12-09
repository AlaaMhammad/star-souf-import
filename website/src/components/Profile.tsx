import { User as UserIcon, Settings, HelpCircle, LogOut, ChevronLeft, Shield, FileText, Trash2, Bell } from 'lucide-react';
import { User } from '../App';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onAccountInfo: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function Profile({ user, onLogout, onDeleteAccount, onAccountInfo, onHelp, onPrivacy, onTerms }: ProfileProps) {
  const menuItems = [
    { icon: Settings, label: 'معلومات الحساب', onClick: onAccountInfo, color: 'text-[#f0e813]' },
    { icon: HelpCircle, label: 'مركز المساعدة', onClick: onHelp, color: 'text-blue-400' },
    { icon: Shield, label: 'سياسة الخصوصية', onClick: onPrivacy, color: 'text-green-400' },
    { icon: FileText, label: 'الشروط والأحكام', onClick: onTerms, color: 'text-purple-400' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24" dir="rtl">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-[#8a850b] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-[#f0e813] rounded-full blur-3xl opacity-20 top-64 -left-32"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="bg-gradient-to-r from-[#8a850b] via-[#6a650b] to-[#8a850b] text-white p-6 rounded-b-3xl shadow-2xl">
          <div className="max-w-md mx-auto">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#f0e813] to-[#d0c813] rounded-2xl flex items-center justify-center shadow-2xl">
                <UserIcon className="w-8 h-8 text-[#0a0a0a]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">حسابي</h1>
                <p className="text-[#f0e813] text-sm font-medium">إدارة حسابك وإعداداتك</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 -mt-4 relative z-10">
        {/* Profile Card */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#8a850b] to-[#f0e813] rounded-full blur-xl opacity-50"></div>
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="relative w-20 h-20 rounded-full border-4 border-[#f0e813] shadow-2xl object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iNjQiIGZpbGw9InVybCgjZ3JhZGllbnQpIi8+CjxjaXJjbGUgY3g9IjY0IiBjeT0iNDgiIHI9IjI0IiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC44Ii8+CjxwYXRoIGQ9Ik0yNCA5NkMyNCA3OS40MzE1IDM3LjQzMTUgNjYgNTQgNjZINzRDOTAuNTY4NSA2NiAxMDQgNzkuNDMxNSAxMDQgOTZWMTI4SDI0Vjk2WiIgZmlsbD0id2hpdGUiIG9wYWNpdHk9IjAuOCIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAiIHkxPSIwIiB4Mj0iMTI4IiB5Mj0iMTI4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiM4YTg1MGIiLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZjBlODEzIi8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPC9zdmc+';
                }}
              />
            </div>
            <div className="flex-1">
              <h2 className="text-white text-xl font-bold mb-1">{user.name}</h2>
              <p className="text-white/60 text-sm break-all">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl mb-6 overflow-hidden">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={item.onClick}
              className="w-full flex items-center justify-between p-5 hover:bg-white/10 transition-all group border-b border-white/10 last:border-b-0"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-white/10 transition-all">
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <span className="text-white font-medium">{item.label}</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-white/40 group-hover:text-white/80 group-hover:-translate-x-1 transition-all" />
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="space-y-3">
          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="w-full bg-gradient-to-r from-[#8a850b] to-[#6a650b] text-white font-bold py-4 rounded-2xl hover:shadow-2xl hover:shadow-[#8a850b]/50 transition-all flex items-center justify-center gap-2"
          >
            <LogOut className="w-5 h-5" />
            <span>تسجيل الخروج</span>
          </button>

          {/* Delete Account Button */}
          <button
            onClick={onDeleteAccount}
            className="w-full bg-red-500/20 border-2 border-red-500/30 text-red-400 font-bold py-4 rounded-2xl hover:bg-red-500/30 hover:border-red-500/50 transition-all flex items-center justify-center gap-2"
          >
            <Trash2 className="w-5 h-5" />
            <span>حذف الحساب نهائياً</span>
          </button>
        </div>

        {/* App Info */}
        <div className="mt-8 bg-gradient-to-br from-[#8a850b]/20 to-[#f0e813]/20 backdrop-blur-md rounded-3xl p-6 border border-[#8a850b]/30 text-center">
          <div className="text-4xl mb-3">🪪</div>
          <h3 className="text-white font-bold text-lg mb-2">STAR SOUF IMPORT</h3>
          <p className="text-white/70 text-sm mb-3">مصمم بطاقات الأعمال الفوري</p>
          <p className="text-[#f0e813] text-xs">الإصدار 1.0.0</p>
          <p className="text-white/50 text-xs mt-2">© 2026 جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
}

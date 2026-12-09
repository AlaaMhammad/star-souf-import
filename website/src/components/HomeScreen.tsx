import { CreditCard, FolderOpen, User as UserIcon, Star, Sparkles, TrendingUp } from 'lucide-react';
import logoImage from 'figma:asset/ed5d60cfe75230df671a0ee4eb65dd0f386bcd7b.png';

interface HomeScreenProps {
  userName: string;
  onDesignCard: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  cardsData: any[];
}

export function HomeScreen({ userName, onDesignCard, onViewHistory, onViewProfile, cardsData }: HomeScreenProps) {
  const completedCards = cardsData.filter(c => c.status === 'completed').length;

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24" dir="rtl">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-[#8a850b] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-[#f0e813] rounded-full blur-3xl opacity-20 -bottom-32 -left-32 animate-pulse delay-1000"></div>
        <div className="absolute w-64 h-64 bg-[#8a850b] rounded-full blur-2xl opacity-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-md mx-auto px-4 pt-8">
        {/* Logo and Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#8a850b] to-[#f0e813] rounded-3xl blur-2xl opacity-60 animate-pulse"></div>
              <img 
                src={logoImage} 
                alt="STAR SOUF IMPORT" 
                className="relative w-32 h-32 rounded-3xl shadow-2xl"
              />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-3">
            <span className="bg-gradient-to-r from-[#f0e813] to-[#8a850b] bg-clip-text text-transparent">
              STAR SOUF IMPORT
            </span>
          </h1>
          <p className="text-white/70 text-lg mb-2">مصمم البطاقات الفوري 🪪</p>
          <div className="flex items-center justify-center gap-2">
            <Star className="w-4 h-4 text-[#f0e813] fill-[#f0e813]" />
            <p className="text-[#f0e813] text-sm font-medium">صمم بطاقتك بسهولة</p>
            <Star className="w-4 h-4 text-[#f0e813] fill-[#f0e813]" />
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-gradient-to-br from-[#8a850b]/20 to-[#6a650b]/20 backdrop-blur-xl rounded-3xl p-5 border border-[#8a850b]/30 shadow-xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#f0e813] to-[#d0c813] rounded-xl flex items-center justify-center shadow-lg">
                <CreditCard className="w-5 h-5 text-[#0a0a0a]" />
              </div>
              <div>
                <p className="text-[#f0e813] text-3xl font-bold leading-none">{cardsData.length}</p>
              </div>
            </div>
            <p className="text-white/70 text-sm">إجمالي البطاقات</p>
          </div>

          <div className="bg-gradient-to-br from-[#8a850b]/20 to-[#6a650b]/20 backdrop-blur-xl rounded-3xl p-5 border border-[#8a850b]/30 shadow-xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#f0e813] to-[#d0c813] rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-[#0a0a0a]" />
              </div>
              <div>
                <p className="text-[#f0e813] text-3xl font-bold leading-none">{completedCards}</p>
              </div>
            </div>
            <p className="text-white/70 text-sm">بطاقات مكتملة</p>
          </div>
        </div>

        {/* Main Action Button */}
        <div className="mb-6">
          <button
            onClick={onDesignCard}
            className="w-full bg-gradient-to-r from-[#8a850b] via-[#6a650b] to-[#8a850b] text-white font-bold py-6 rounded-3xl hover:shadow-2xl hover:shadow-[#8a850b]/50 transition-all duration-300 transform hover:scale-[1.02] relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <div className="relative flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-[#f0e813] rounded-xl flex items-center justify-center shadow-xl group-hover:rotate-12 transition-transform text-2xl">
                🪪
              </div>
              <div className="text-right">
                <p className="text-2xl mb-1">صمم بطاقة جديدة</p>
                <p className="text-[#f0e813] text-sm font-normal">اختر نوع البطاقة وابدأ التصميم</p>
              </div>
            </div>
          </button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button
            onClick={onViewHistory}
            className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 hover:bg-white/10 hover:border-[#8a850b]/50 transition-all group"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-[#8a850b]/20 to-[#6a650b]/20 border border-[#8a850b]/30 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg">
                <FolderOpen className="w-7 h-7 text-[#f0e813]" />
              </div>
              <p className="text-white font-bold mb-1">بطاقاتي</p>
              <p className="text-white/60 text-xs">عرض جميع البطاقات</p>
            </div>
          </button>

          <button
            onClick={onViewProfile}
            className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 hover:bg-white/10 hover:border-[#8a850b]/50 transition-all group"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-[#8a850b]/20 to-[#6a650b]/20 border border-[#8a850b]/30 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg">
                <TrendingUp className="w-7 h-7 text-[#f0e813]" />
              </div>
              <p className="text-white font-bold mb-1">حسابي</p>
              <p className="text-white/60 text-xs">الإعدادات والملف الشخصي</p>
            </div>
          </button>
        </div>

        {/* Features */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <div className="flex items-center gap-2 mb-5">
            <Sparkles className="w-5 h-5 text-[#f0e813]" />
            <h2 className="text-white font-bold">أنواع بطاقات الأعمال</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-3 group">
              <div className="w-10 h-10 bg-[#8a850b]/20 rounded-xl flex items-center justify-center flex-shrink-0 border border-[#8a850b]/30 group-hover:bg-[#8a850b]/30 transition-all">
                <span className="text-xl">💼</span>
              </div>
              <div>
                <p className="text-white font-medium mb-1">بطاقة أعمال كلاسيكية</p>
                <p className="text-white/60 text-sm">بطاقة أعمال تقليدية احترافية</p>
              </div>
            </div>

            <div className="flex items-start gap-3 group">
              <div className="w-10 h-10 bg-[#8a850b]/20 rounded-xl flex items-center justify-center flex-shrink-0 border border-[#8a850b]/30 group-hover:bg-[#8a850b]/30 transition-all">
                <span className="text-xl">👤</span>
              </div>
              <div>
                <p className="text-white font-medium mb-1">بطاقة أعما�� شخصية</p>
                <p className="text-white/60 text-sm">بطاقة أعمال شخصية مميزة</p>
              </div>
            </div>

            <div className="flex items-start gap-3 group">
              <div className="w-10 h-10 bg-[#8a850b]/20 rounded-xl flex items-center justify-center flex-shrink-0 border border-[#8a850b]/30 group-hover:bg-[#8a850b]/30 transition-all">
                <span className="text-xl">🏢</span>
              </div>
              <div>
                <p className="text-white font-medium mb-1">بطاقة أعمال شركة</p>
                <p className="text-white/60 text-sm">بطاقة أعمال مؤسسية راقية</p>
              </div>
            </div>

            <div className="flex items-start gap-3 group">
              <div className="w-10 h-10 bg-[#8a850b]/20 rounded-xl flex items-center justify-center flex-shrink-0 border border-[#8a850b]/30 group-hover:bg-[#8a850b]/30 transition-all">
                <span className="text-xl">🪪</span>
              </div>
              <div>
                <p className="text-white font-medium mb-1">بطاقة هوية موظف</p>
                <p className="text-white/60 text-sm">بطاقة تعريف وظيفية رسمية</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-3xl p-6 border-2 border-[#f0e813]/30 shadow-2xl text-center">
          <div className="text-5xl mb-4">🌟</div>
          <h3 className="text-white text-xl font-bold mb-2">مصمم بطاقات أعمال احترافي</h3>
          <p className="text-[#f0e813] text-sm leading-relaxed mb-4">
            صمم بطاقات أعمالك بكل سهولة واحترافية مع أدوات تصميم متقدمة
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 bg-[#f0e813] rounded-full animate-pulse"></div>
            <p className="text-white/80 text-xs">خدمة متاحة 24/7</p>
            <div className="w-2 h-2 bg-[#f0e813] rounded-full animate-pulse delay-300"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
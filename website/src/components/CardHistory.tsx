import { ChevronRight, Calendar, Eye, CreditCard, Clock, CheckCircle, Loader } from 'lucide-react';
import { CardDesignData } from './CardDesignForm';

interface CardHistoryProps {
  onBack: () => void;
  cards: CardDesignData[];
  onViewCard: (card: CardDesignData) => void;
}

const cardTypeNames = {
  classic: 'بطاقة أعمال كلاسيكية',
  personal: 'بطاقة أعمال شخصية',
  corporate: 'بطاقة أعمال شركة',
  digital: 'بطاقة أعمال رقمية',
  'employee-id': 'بطاقة هوية موظف',
  vip: 'بطاقة عضوية VIP'
};

const cardTypeEmojis = {
  classic: '💼',
  personal: '👤',
  corporate: '🏢',
  digital: '📱',
  'employee-id': '🪪',
  vip: '⭐'
};

const statusConfig = {
  pending: {
    label: 'في الانتظار',
    icon: Clock,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/20',
    border: 'border-yellow-500/30'
  },
  'in-progress': {
    label: 'قيد التنفيذ',
    icon: Loader,
    color: 'text-blue-400',
    bg: 'bg-blue-500/20',
    border: 'border-blue-500/30'
  },
  completed: {
    label: 'مكتملة',
    icon: CheckCircle,
    color: 'text-green-400',
    bg: 'bg-green-500/20',
    border: 'border-green-500/30'
  }
};

export function CardHistory({ onBack, cards, onViewCard }: CardHistoryProps) {
  const stats = {
    total: cards.length,
    completed: cards.filter(c => c.status === 'completed').length,
    inProgress: cards.filter(c => c.status === 'in-progress').length,
    pending: cards.filter(c => c.status === 'pending').length
  };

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
            <button
              onClick={onBack}
              className="mb-6 text-[#f0e813] hover:text-white flex items-center gap-2 transition-colors font-medium group"
            >
              <ChevronRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>رجوع</span>
            </button>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#f0e813] to-[#d0c813] rounded-2xl flex items-center justify-center shadow-2xl">
                <Calendar className="w-8 h-8 text-[#0a0a0a]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">بطاقاتي</h1>
                <p className="text-[#f0e813] text-sm font-medium">عرض جميع البطاقات المصممة</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 -mt-4 relative z-10">
        {/* Statistics */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-3 border border-white/10 text-center">
            <div className="text-xl font-bold text-white mb-1">{stats.total}</div>
            <div className="text-xs text-white/60">إجمالي</div>
          </div>
          <div className="bg-green-500/20 backdrop-blur-xl rounded-2xl p-3 border border-green-500/30 text-center">
            <div className="text-xl font-bold text-green-400 mb-1">{stats.completed}</div>
            <div className="text-xs text-green-400/80">مكتملة</div>
          </div>
          <div className="bg-blue-500/20 backdrop-blur-xl rounded-2xl p-3 border border-blue-500/30 text-center">
            <div className="text-xl font-bold text-blue-400 mb-1">{stats.inProgress}</div>
            <div className="text-xs text-blue-400/80">قيد التنفيذ</div>
          </div>
          <div className="bg-yellow-500/20 backdrop-blur-xl rounded-2xl p-3 border border-yellow-500/30 text-center">
            <div className="text-xl font-bold text-yellow-400 mb-1">{stats.pending}</div>
            <div className="text-xs text-yellow-400/80">انتظار</div>
          </div>
        </div>

        {/* Cards List */}
        {cards.length === 0 ? (
          <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-12 border border-white/10 shadow-2xl text-center">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-10 h-10 text-white/40" />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">لا توجد بطاقات بعد</h3>
            <p className="text-white/60 text-sm">ابدأ بتصميم بطاقتك الأولى الآن</p>
          </div>
        ) : (
          <div className="space-y-4">
            {cards.map((card) => {
              const status = statusConfig[card.status || 'pending'];
              const StatusIcon = status.icon;
              
              return (
                <div
                  key={card.id}
                  className="bg-white/5 backdrop-blur-2xl rounded-3xl p-5 border border-white/10 shadow-2xl hover:bg-white/10 transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{cardTypeEmojis[card.cardType]}</div>
                      <div>
                        <h3 className="text-white font-bold">{cardTypeNames[card.cardType]}</h3>
                        <p className="text-white/60 text-sm">{card.designInfo.title}</p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${status.bg} border ${status.border}`}>
                      <StatusIcon className={`w-4 h-4 ${status.color} ${card.status === 'in-progress' ? 'animate-spin' : ''}`} />
                      <span className={`text-xs font-medium ${status.color}`}>{status.label}</span>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-xl p-3 mb-4">
                    <p className="text-white/60 text-xs mb-1">النص الرئيسي</p>
                    <p className="text-white text-sm font-medium line-clamp-2">{card.designInfo.mainText}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-white/60 text-xs mb-1">نمط الخط</p>
                      <p className="text-white text-sm font-medium capitalize">{card.designInfo.fontStyle}</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-white/60 text-xs mb-1">اللون</p>
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-5 h-5 rounded border border-white/20" 
                          style={{ backgroundColor: card.designInfo.backgroundColor }}
                        />
                        <p className="text-white text-sm font-medium">مخصص</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-xl p-3 mb-4">
                    <p className="text-white/60 text-xs mb-1">تاريخ التصميم</p>
                    <div className="flex items-center gap-2 text-white text-sm font-medium">
                      <Calendar className="w-3 h-3" />
                      {card.date}
                    </div>
                  </div>

                  <button
                    onClick={() => onViewCard(card)}
                    className="w-full bg-gradient-to-r from-[#8a850b] to-[#6a650b] text-white font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-[#8a850b]/30 transition-all flex items-center justify-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    <span>عرض التفاصيل</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
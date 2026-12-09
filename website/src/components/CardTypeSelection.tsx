import { ChevronRight, CreditCard, Briefcase, IdCard, Star, Building2, Users } from 'lucide-react';

export type CardType = 'classic' | 'personal' | 'corporate' | 'digital' | 'employee-id' | 'vip';

interface CardTypeSelectionProps {
  onBack: () => void;
  onSelectCardType: (cardType: CardType) => void;
}

const cardTypes = [
  {
    id: 'classic' as CardType,
    name: 'بطاقة أعمال كلاسيكية',
    emoji: '💼',
    icon: Briefcase,
    description: 'بطاقة أعمال تقليدية احترافية',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-500/20',
    borderColor: 'border-blue-500/30'
  },
  {
    id: 'personal' as CardType,
    name: 'بطاقة أعمال شخصية',
    emoji: '👤',
    icon: CreditCard,
    description: 'بطاقة أعمال شخصية مميزة',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-500/20',
    borderColor: 'border-purple-500/30'
  },
  {
    id: 'corporate' as CardType,
    name: 'بطاقة أعمال شركة',
    emoji: '🏢',
    icon: Building2,
    description: 'بطاقة أعمال مؤسسية راقية',
    color: 'from-gray-500 to-gray-600',
    bgColor: 'bg-gray-500/20',
    borderColor: 'border-gray-500/30'
  },
  {
    id: 'digital' as CardType,
    name: 'بطاقة أعمال رقمية',
    emoji: '📱',
    icon: CreditCard,
    description: 'بطاقة أعمال رقمية عصرية',
    color: 'from-teal-500 to-teal-600',
    bgColor: 'bg-teal-500/20',
    borderColor: 'border-teal-500/30'
  },
  {
    id: 'employee-id' as CardType,
    name: 'بطاقة هوية موظف',
    emoji: '🪪',
    icon: IdCard,
    description: 'بطاقة تعريف وظيفية',
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-500/20',
    borderColor: 'border-green-500/30'
  },
  {
    id: 'vip' as CardType,
    name: 'بطاقة عضوية VIP',
    emoji: '⭐',
    icon: Star,
    description: 'بطاقة عضوية مميزة وفاخرة',
    color: 'from-yellow-500 to-yellow-600',
    bgColor: 'bg-yellow-500/20',
    borderColor: 'border-yellow-500/30'
  }
];

export function CardTypeSelection({ onBack, onSelectCardType }: CardTypeSelectionProps) {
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
              <div className="w-16 h-16 bg-gradient-to-br from-[#f0e813] to-[#d0c813] rounded-2xl flex items-center justify-center shadow-2xl text-3xl">
                🪪
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">اختر نوع البطاقة</h1>
                <p className="text-[#f0e813] text-sm font-medium">حدد نوع البطاقة التي تريد تصميمها</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 -mt-4 relative z-10">
        <div className="space-y-4">
          {cardTypes.map((cardType) => {
            const Icon = cardType.icon;
            return (
              <button
                key={cardType.id}
                onClick={() => onSelectCardType(cardType.id)}
                className={`w-full bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl hover:bg-white/10 hover:border-[#8a850b]/50 transition-all group text-right`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 ${cardType.bgColor} border ${cardType.borderColor} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <span className="text-3xl">{cardType.emoji}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg mb-1">{cardType.name}</h3>
                    <p className="text-white/60 text-sm">{cardType.description}</p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-[#f0e813] opacity-0 group-hover:opacity-100 group-hover:-translate-x-1 transition-all" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-gradient-to-br from-[#8a850b]/20 to-[#f0e813]/20 backdrop-blur-md rounded-3xl p-5 border border-[#8a850b]/30">
          <p className="text-white/70 text-sm leading-relaxed text-center">
            ✨ اختر نوع البطاقة وقم بتصميمها بسهولة واحترافية
          </p>
        </div>
      </div>
    </div>
  );
}
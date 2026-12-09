import { ChevronRight, Type, Palette, User, Phone, Mail, MapPin, FileText, CheckCircle, Clock, Loader, Download } from 'lucide-react';
import { CardDesignData } from './CardDesignForm';

interface CardPreviewProps {
  onBack: () => void;
  card: CardDesignData;
}

const cardTypeNames = {
  business: 'بطاقة أعمال',
  wedding: 'بطاقة زواج',
  birthday: 'بطاقة عيد ميلاد',
  'thank-you': 'بطاقة شكر',
  greeting: 'بطاقة تهنئة',
  'id-card': 'بطاقة هوية'
};

const cardTypeEmojis = {
  business: '💼',
  wedding: '💍',
  birthday: '🎂',
  'thank-you': '🙏',
  greeting: '🎉',
  'id-card': '🪪'
};

const statusConfig = {
  pending: {
    label: 'في الانتظار',
    icon: Clock,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/20',
    border: 'border-yellow-500/30',
    message: 'سيتم طباعة بطاقتك قريباً'
  },
  'in-progress': {
    label: 'قيد التنفيذ',
    icon: Loader,
    color: 'text-blue-400',
    bg: 'bg-blue-500/20',
    border: 'border-blue-500/30',
    message: 'جاري العمل على تصميم بطاقتك'
  },
  completed: {
    label: 'مكتملة',
    icon: CheckCircle,
    color: 'text-green-400',
    bg: 'bg-green-500/20',
    border: 'border-green-500/30',
    message: 'بطاقتك جاهزة للطباعة والاستخدام'
  }
};

export function CardPreview({ onBack, card }: CardPreviewProps) {
  const status = statusConfig[card.status || 'pending'];
  const StatusIcon = status.icon;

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

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[#f0e813] to-[#d0c813] rounded-2xl flex items-center justify-center shadow-2xl text-3xl">
                  {cardTypeEmojis[card.cardType]}
                </div>
                <div>
                  <h1 className="text-3xl font-bold mb-1">معاينة البطاقة</h1>
                  <p className="text-[#f0e813] text-sm font-medium">{cardTypeNames[card.cardType]}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 -mt-4 relative z-10">
        {/* Status Card */}
        <div className={`${status.bg} backdrop-blur-2xl rounded-3xl p-6 border ${status.border} shadow-2xl mb-6`}>
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center`}>
              <StatusIcon className={`w-7 h-7 ${status.color} ${card.status === 'in-progress' ? 'animate-spin' : ''}`} />
            </div>
            <div>
              <p className={`text-xl font-bold ${status.color}`}>{status.label}</p>
              <p className={`text-sm ${status.color} opacity-80`}>{status.message}</p>
            </div>
          </div>
        </div>

        {/* Card Preview */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <h2 className="text-white font-bold mb-4 flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#f0e813]" />
            معاينة التصميم
          </h2>

          {/* Card Design Preview */}
          <div 
            className="rounded-2xl p-8 shadow-2xl mb-4 min-h-[300px] flex flex-col justify-center"
            style={{ 
              backgroundColor: card.designInfo.backgroundColor,
              color: card.designInfo.textColor
            }}
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-3">{card.designInfo.title}</h2>
              {card.designInfo.subtitle && (
                <p className="text-xl mb-6 opacity-80">{card.designInfo.subtitle}</p>
              )}
              <div className="border-t-2 border-current opacity-30 my-6 max-w-xs mx-auto"></div>
              <p className="text-lg leading-relaxed whitespace-pre-line">{card.designInfo.mainText}</p>
              
              {/* Contact Info for business/ID cards */}
              {(card.cardType === 'business' || card.cardType === 'id-card') && card.contactInfo && (
                <>
                  <div className="border-t-2 border-current opacity-30 my-6 max-w-xs mx-auto"></div>
                  <div className="text-sm space-y-2">
                    {card.contactInfo.name && <p>{card.contactInfo.name}</p>}
                    {card.contactInfo.phone && <p>📞 {card.contactInfo.phone}</p>}
                    {card.contactInfo.email && <p>✉️ {card.contactInfo.email}</p>}
                    {card.contactInfo.website && <p>🌐 {card.contactInfo.website}</p>}
                    {card.contactInfo.address && <p>📍 {card.contactInfo.address}</p>}
                  </div>
                </>
              )}
            </div>
          </div>

          <p className="text-white/60 text-xs text-center">
            هذه معاينة للتصميم. قد تختلف النتيجة النهائية قليلاً عند الطباعة
          </p>
        </div>

        {/* Design Details */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <h2 className="text-white font-bold mb-4 flex items-center gap-2">
            <Type className="w-5 h-5 text-[#f0e813]" />
            تفاصيل التصميم
          </h2>

          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <div className="w-10 h-10 bg-[#8a850b]/20 rounded-lg flex items-center justify-center">
                <Type className="w-5 h-5 text-[#f0e813]" />
              </div>
              <div>
                <p className="text-white/60 text-xs">نمط الخط</p>
                <p className="text-white font-medium capitalize">{card.designInfo.fontStyle}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <div className="w-10 h-10 bg-[#8a850b]/20 rounded-lg flex items-center justify-center">
                <Palette className="w-5 h-5 text-[#f0e813]" />
              </div>
              <div className="flex-1">
                <p className="text-white/60 text-xs mb-2">الألوان</p>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <div 
                      className="w-6 h-6 rounded border border-white/20" 
                      style={{ backgroundColor: card.designInfo.backgroundColor }}
                    />
                    <span className="text-white text-xs">خلفية</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div 
                      className="w-6 h-6 rounded border border-white/20" 
                      style={{ backgroundColor: card.designInfo.textColor }}
                    />
                    <span className="text-white text-xs">نص</span>
                  </div>
                </div>
              </div>
            </div>

            {card.notes && (
              <div className="p-3 bg-white/5 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-4 h-4 text-[#f0e813]" />
                  <p className="text-white/60 text-xs">ملاحظات</p>
                </div>
                <p className="text-white font-medium leading-relaxed">{card.notes}</p>
              </div>
            )}
          </div>
        </div>

        {/* Download Button */}
        {card.status === 'completed' && (
          <button
            onClick={() => alert('سيتم إضافة وظيفة التحميل قريباً')}
            className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white font-bold py-4 rounded-2xl hover:shadow-2xl hover:shadow-green-600/50 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2 mb-6"
          >
            <Download className="w-5 h-5" />
            <span>تحميل البطاقة</span>
          </button>
        )}

        {/* Info Box */}
        <div className="bg-gradient-to-br from-[#8a850b]/20 to-[#f0e813]/20 backdrop-blur-md rounded-3xl p-5 border border-[#8a850b]/30">
          <p className="text-white/70 text-sm leading-relaxed text-center">
            ✨ تم حفظ التصميم بنجاح في بطاقاتي
          </p>
        </div>
      </div>
    </div>
  );
}

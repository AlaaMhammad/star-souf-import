import { ChevronRight, User, Phone, Mail, MapPin, Type, Palette, Image as ImageIcon, FileText, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { CardType } from './CardTypeSelection';

export interface CardDesignData {
  id?: string;
  date?: string;
  status?: 'pending' | 'in-progress' | 'completed';
  cardType: CardType;
  designInfo: {
    title: string;
    subtitle?: string;
    mainText: string;
    backgroundColor: string;
    textColor: string;
    fontStyle: 'classic' | 'modern' | 'elegant';
  };
  contactInfo?: {
    name?: string;
    phone?: string;
    email?: string;
    address?: string;
    website?: string;
  };
  notes?: string;
}

interface CardDesignFormProps {
  onBack: () => void;
  onSubmit: (data: CardDesignData) => void;
  cardType: CardType;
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

const fontStyles = [
  { id: 'classic', name: 'كلاسيكي', preview: 'أنيق ومحاظ' },
  { id: 'modern', name: 'عصري', preview: 'جريء وحديث' },
  { id: 'elegant', name: 'راقي', preview: 'فاخر ومميز' }
];

const colorOptions = [
  { name: 'ذهبي', bg: '#8a850b', text: '#ffffff' },
  { name: 'أسود', bg: '#0a0a0a', text: '#f0e813' },
  { name: 'أبيض', bg: '#ffffff', text: '#0a0a0a' },
  { name: 'أزرق', bg: '#1e40af', text: '#ffffff' },
  { name: 'وردي', bg: '#ec4899', text: '#ffffff' },
  { name: 'أخضر', bg: '#059669', text: '#ffffff' }
];

export function CardDesignForm({ onBack, onSubmit, cardType }: CardDesignFormProps) {
  const [formData, setFormData] = useState<CardDesignData>({
    cardType,
    designInfo: {
      title: '',
      subtitle: '',
      mainText: '',
      backgroundColor: '#8a850b',
      textColor: '#ffffff',
      fontStyle: 'modern'
    },
    contactInfo: {
      name: '',
      phone: '',
      email: '',
      address: '',
      website: ''
    },
    notes: ''
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.designInfo.title.trim()) newErrors.title = 'العنوان مطلوب';
    if (!formData.designInfo.mainText.trim()) newErrors.mainText = 'النص الرئيسي مطلوب';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const needsContactInfo = cardType === 'business' || cardType === 'id-card';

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
                {cardTypeEmojis[cardType]}
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">تصميم البطاقة</h1>
                <p className="text-[#f0e813] text-sm font-medium">{cardTypeNames[cardType]}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-md mx-auto px-4 -mt-4 relative z-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Design Information */}
          <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl">
            <h2 className="text-white font-bold mb-4 flex items-center gap-2">
              <Palette className="w-5 h-5 text-[#f0e813]" />
              معلومات التصميم
            </h2>
            
            <div className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-white/80 text-sm mb-2 font-medium">العنوان الرئيسي *</label>
                <div className="relative">
                  <Type className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                  <input
                    type="text"
                    value={formData.designInfo.title}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      designInfo: { ...formData.designInfo, title: e.target.value } 
                    })}
                    className={`w-full pr-11 pl-4 py-3 bg-white/5 border-2 rounded-xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40 ${
                      errors.title ? 'border-red-500' : 'border-white/10'
                    }`}
                    placeholder="مثال: STAR SOUF IMPORT"
                  />
                </div>
                {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title}</p>}
              </div>

              {/* Subtitle */}
              <div>
                <label className="block text-white/80 text-sm mb-2 font-medium">العنوان الفرعي</label>
                <div className="relative">
                  <Type className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                  <input
                    type="text"
                    value={formData.designInfo.subtitle}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      designInfo: { ...formData.designInfo, subtitle: e.target.value } 
                    })}
                    className="w-full pr-11 pl-4 py-3 bg-white/5 border-2 border-white/10 rounded-xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40"
                    placeholder="مثال: خدمات لوجستية متكاملة"
                  />
                </div>
              </div>

              {/* Main Text */}
              <div>
                <label className="block text-white/80 text-sm mb-2 font-medium">النص الرئيسي *</label>
                <div className="relative">
                  <FileText className="absolute right-3 top-3 text-white/40 w-5 h-5" />
                  <textarea
                    value={formData.designInfo.mainText}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      designInfo: { ...formData.designInfo, mainText: e.target.value } 
                    })}
                    className={`w-full pr-11 pl-4 py-3 bg-white/5 border-2 rounded-xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40 min-h-24 ${
                      errors.mainText ? 'border-red-500' : 'border-white/10'
                    }`}
                    placeholder="اكتب النص الذي تريد ظهوره في البطاقة..."
                  />
                </div>
                {errors.mainText && <p className="text-red-400 text-xs mt-1">{errors.mainText}</p>}
              </div>

              {/* Font Style */}
              <div>
                <label className="block text-white/80 text-sm mb-2 font-medium">نمط الخط</label>
                <div className="grid grid-cols-3 gap-2">
                  {fontStyles.map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setFormData({ 
                        ...formData, 
                        designInfo: { ...formData.designInfo, fontStyle: style.id as any } 
                      })}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        formData.designInfo.fontStyle === style.id
                          ? 'bg-[#8a850b] border-[#f0e813] text-white'
                          : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30'
                      }`}
                    >
                      <p className="font-bold text-sm mb-1">{style.name}</p>
                      <p className="text-xs opacity-70">{style.preview}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Options */}
              <div>
                <label className="block text-white/80 text-sm mb-2 font-medium">الألوان</label>
                <div className="grid grid-cols-3 gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setFormData({ 
                        ...formData, 
                        designInfo: { 
                          ...formData.designInfo, 
                          backgroundColor: color.bg,
                          textColor: color.text
                        } 
                      })}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        formData.designInfo.backgroundColor === color.bg
                          ? 'border-[#f0e813] scale-105'
                          : 'border-white/10 hover:border-white/30'
                      }`}
                      style={{ backgroundColor: color.bg }}
                    >
                      <p className="font-bold text-sm" style={{ color: color.text }}>{color.name}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information (for business/ID cards) */}
          {needsContactInfo && (
            <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-white font-bold mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-[#f0e813]" />
                معلومات الاتصال
              </h2>

              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-white/80 text-sm mb-2 font-medium">الاسم</label>
                  <div className="relative">
                    <User className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                    <input
                      type="text"
                      value={formData.contactInfo?.name}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        contactInfo: { ...formData.contactInfo, name: e.target.value } 
                      })}
                      className="w-full pr-11 pl-4 py-3 bg-white/5 border-2 border-white/10 rounded-xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40"
                      placeholder="الاسم الكامل"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-white/80 text-sm mb-2 font-medium">رقم الهاتف</label>
                  <div className="relative">
                    <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                    <input
                      type="tel"
                      value={formData.contactInfo?.phone}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        contactInfo: { ...formData.contactInfo, phone: e.target.value } 
                      })}
                      className="w-full pr-11 pl-4 py-3 bg-white/5 border-2 border-white/10 rounded-xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40"
                      placeholder="+966 5X XXX XXXX"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-white/80 text-sm mb-2 font-medium">البريد الإلكتروني</label>
                  <div className="relative">
                    <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                    <input
                      type="email"
                      value={formData.contactInfo?.email}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        contactInfo: { ...formData.contactInfo, email: e.target.value } 
                      })}
                      className="w-full pr-11 pl-4 py-3 bg-white/5 border-2 border-white/10 rounded-xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40"
                      placeholder="info@example.com"
                    />
                  </div>
                </div>

                {/* Website */}
                <div>
                  <label className="block text-white/80 text-sm mb-2 font-medium">الموقع الإلكتروني</label>
                  <div className="relative">
                    <ImageIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                    <input
                      type="text"
                      value={formData.contactInfo?.website}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        contactInfo: { ...formData.contactInfo, website: e.target.value } 
                      })}
                      className="w-full pr-11 pl-4 py-3 bg-white/5 border-2 border-white/10 rounded-xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40"
                      placeholder="www.example.com"
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-white/80 text-sm mb-2 font-medium">العنوان</label>
                  <div className="relative">
                    <MapPin className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                    <input
                      type="text"
                      value={formData.contactInfo?.address}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        contactInfo: { ...formData.contactInfo, address: e.target.value } 
                      })}
                      className="w-full pr-11 pl-4 py-3 bg-white/5 border-2 border-white/10 rounded-xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40"
                      placeholder="العنوان الكامل"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notes */}
          <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl">
            <h2 className="text-white font-bold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#f0e813]" />
              ملاحظات إضافية
            </h2>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full p-4 bg-white/5 border-2 border-white/10 rounded-xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40 min-h-20"
              placeholder="أي ملاحظات خاصة بالتصميم..."
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#8a850b] to-[#6a650b] text-white font-bold py-4 rounded-2xl hover:shadow-2xl hover:shadow-[#8a850b]/50 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-5 h-5" />
            <span>حفظ التصميم</span>
          </button>
        </form>
      </div>
    </div>
  );
}
import { ChevronRight, Phone, MessageSquare, Mail, Globe, Clock, HelpCircle, CreditCard } from 'lucide-react';
import { useState } from 'react';
import logoImage from 'figma:asset/ed5d60cfe75230df671a0ee4eb65dd0f386bcd7b.png';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'كيف أبدأ في تصميم بطاقة عمل؟',
      answer: 'ابدأ من الصفحة الرئيسية بالضغط على "إنشاء بطاقة جديدة"، ثم اختر القالب المناسب وأدخل معلوماتك. يمكنك معاينة البطاقة وتحميلها فوراً.'
    },
    {
      question: 'كم عدد القوالب المتاحة؟',
      answer: 'يوفر التطبيق 4 قوالب احترافية: كلاسيكي، عصري، أنيق، وبسيط. كل قالب مصمم بعناية ليناسب احتياجاتك المهنية.'
    },
    {
      question: 'هل يمكنني تعديل البطاقة بعد إنشائها؟',
      answer: 'نعم بالتأكيد! يمكنك تعديل أي بطاقة في أي وقت من خلال صفحة "بطاقاتي". جميع تعديلاتك تُحفظ تلقائياً.'
    },
    {
      question: 'كيف يمكنن�� تحميل البطاقة؟',
      answer: 'بعد إنشاء البطاقة، اضغط على زر "معاينة" ثم "تحميل البطاقة". سيتم تحميل البطاقة بجودة عالية جاهزة للطباعة.'
    },
    {
      question: 'هل الخدمة مجانية؟',
      answer: 'نعم، خدمة تصميم بطاقات الأعمال مجانية بالكامل. يمكنك إنشاء وتحميل عدد غير محدود من البطاقات دون أي رسوم.'
    },
    {
      question: 'هل بياناتي آمنة؟',
      answer: 'نعم، جميع بياناتك محفوظة محلياً في متصفحك فقط. نحن لا نخزن معلوماتك الشخصية على خوادمنا، مما يضمن أقصى درجات الخصوصية.'
    }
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
            <button
              onClick={onBack}
              className="mb-6 text-[#f0e813] hover:text-white flex items-center gap-2 transition-colors font-medium group"
            >
              <ChevronRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>رجوع</span>
            </button>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#f0e813] to-[#d0c813] rounded-2xl flex items-center justify-center shadow-2xl">
                <HelpCircle className="w-8 h-8 text-[#0a0a0a]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">مركز المساعدة</h1>
                <p className="text-[#f0e813] text-sm font-medium">نحن هنا لمساعدتك</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 -mt-4 relative z-10">
        {/* Contact Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-5 border border-white/10 shadow-xl text-center">
            <div className="w-14 h-14 bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <Mail className="w-7 h-7 text-white" />
            </div>
            <p className="text-white font-bold mb-1">البريد الإلكتروني</p>
            <p className="text-[#f0e813] text-xs break-all">support@starsoufimport.shop</p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-5 border border-white/10 shadow-xl text-center">
            <div className="w-14 h-14 bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <MessageSquare className="w-7 h-7 text-white" />
            </div>
            <p className="text-white font-bold mb-1">الدعم الفني</p>
            <p className="text-[#f0e813] text-xs">متاح 24/7</p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle className="w-5 h-5 text-[#f0e813]" />
            <h2 className="text-white font-bold text-lg">الأسئلة الشائعة</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden hover:border-[#8a850b]/50 transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-4 text-right flex items-center justify-between group"
                >
                  <span className="text-white font-medium text-sm">{faq.question}</span>
                  <ChevronRight
                    className={`w-5 h-5 text-[#f0e813] transition-transform flex-shrink-0 mr-2 ${
                      openFaq === index ? '-rotate-90' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-4 pb-4">
                    <p className="text-white/70 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <h2 className="text-white font-bold mb-4">روابط سريعة</h2>
          <div className="space-y-3">
            <a
              href="https://starsoufimport.shop"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all group"
            >
              <div className="w-10 h-10 bg-[#8a850b]/20 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-[#f0e813]" />
              </div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">زيارة موقعنا</p>
                <p className="text-white/60 text-xs">starsoufimport.shop</p>
              </div>
              <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white/80 group-hover:-translate-x-1 transition-all" />
            </a>

            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <div className="w-10 h-10 bg-[#8a850b]/20 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#f0e813]" />
              </div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">ساعات العمل</p>
                <p className="text-white/60 text-xs">متاح 24/7 طوال أيام الأسبوع</p>
              </div>
            </div>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-gradient-to-br from-[#8a850b]/20 to-[#f0e813]/20 backdrop-blur-md rounded-3xl p-6 border border-[#8a850b]/30 text-center">
          <div className="flex justify-center mb-4">
            <img 
              src={logoImage} 
              alt="STAR SOUF IMPORT" 
              className="w-16 h-16 rounded-2xl shadow-lg"
            />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">STAR SOUF IMPORT</h3>
          <p className="text-white/70 text-sm mb-3">مصمم بطاقات الأعمال الفوري 🪪</p>
          <p className="text-[#f0e813] text-xs mb-1">الإصدار 1.0.0</p>
          <p className="text-white/50 text-xs">© 2026 جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
}
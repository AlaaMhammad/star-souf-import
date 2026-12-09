import { ChevronRight, Shield, Lock, Eye, Database, CheckCircle } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  const sections = [
    {
      icon: Database,
      title: 'جمع البيانات',
      content: 'نقوم بجمع المعلومات التي تقدمها طوعاً عند إنشاء بطاقة العمل، بما في ذلك الاسم، البريد الإلكتروني، رقم الهاتف، والمعلومات المهنية الأخرى. جميع هذه البيانات تُحفظ محلياً في متصفحك ولا نقوم بتخزينها على خوادمنا.'
    },
    {
      icon: Lock,
      title: 'حماية البيانات',
      content: 'نستخدم تقنيات التشفير المتقدمة لحماية بياناتك. جميع المعلومات محفوظة محلياً في متصفحك باستخدام localStorage، مما يعني أن بياناتك تبقى تحت سيطرتك الكاملة.'
    },
    {
      icon: Eye,
      title: 'استخدام المعلومات',
      content: 'نستخدم المعلومات التي تقدمها فقط لتوفير خدمة تصميم بطاقات الأعمال. لا نقوم ببيع أو مشاركة أو تأجير معلوماتك الشخصية مع أي طرف ثالث.'
    },
    {
      icon: Shield,
      title: 'الخصوصية والأمان',
      content: 'نلتزم بحماية خصوصيتك. لا نستخدم ملفات تعريف الارتباط للتتبع أو الإعلانات. جميع البيانات محفوظة محلياً ولا يتم إرسالها إلى أي خادم خارجي.'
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
                <Shield className="w-8 h-8 text-[#0a0a0a]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">سياسة الخصوصية</h1>
                <p className="text-[#f0e813] text-sm font-medium">حماية بياناتك أولويتنا</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 -mt-4 relative z-10">
        {/* Introduction */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-[#f0e813]" />
            <h2 className="text-white font-bold">مقدمة</h2>
          </div>
          <p className="text-white/70 text-sm leading-relaxed">
            في STAR SOUF IMPORT، نحن ملتزمون بحماية خصوصيتك وأمان بياناتك. توضح سياسة الخصوصية هذه كيفية جمع واستخدام وحماية معلوماتك الشخصية عند استخدام تطبيق تصميم بطاقات الأعمال.
          </p>
          <div className="mt-4 p-3 bg-[#f0e813]/10 border border-[#f0e813]/20 rounded-xl">
            <p className="text-[#f0e813] text-xs font-medium">
              آخر تحديث: فبراير 2026
            </p>
          </div>
        </div>

        {/* Privacy Sections */}
        <div className="space-y-4 mb-6">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-2xl rounded-3xl p-5 border border-white/10 shadow-2xl hover:bg-white/10 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <section.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold mb-2">{section.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{section.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Your Rights */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <h2 className="text-white font-bold mb-4">حقوقك</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-[#f0e813] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle className="w-4 h-4 text-[#0a0a0a]" />
              </div>
              <p className="text-white/70 text-sm">الحق في الوصول إلى بياناتك الشخصية ومراجعتها</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-[#f0e813] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle className="w-4 h-4 text-[#0a0a0a]" />
              </div>
              <p className="text-white/70 text-sm">الحق في تصحيح أو تحديث معلوماتك</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-[#f0e813] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle className="w-4 h-4 text-[#0a0a0a]" />
              </div>
              <p className="text-white/70 text-sm">الحق في حذف بياناتك الشخصية في أي وقت</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-[#f0e813] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle className="w-4 h-4 text-[#0a0a0a]" />
              </div>
              <p className="text-white/70 text-sm">الحق في الاعتراض على معالجة بياناتك</p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-br from-[#8a850b]/20 to-[#f0e813]/20 backdrop-blur-md rounded-3xl p-6 border border-[#8a850b]/30">
          <h2 className="text-white font-bold mb-3">تواصل معنا</h2>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            إذا كان لديك أي أسئلة حول سياسة الخصوصية أو كيفية استخدام بياناتك، يرجى التواصل معنا:
          </p>
          <div className="space-y-2">
            <p className="text-[#f0e813] text-sm font-medium">
              📧 privacy@starsoufimport.shop
            </p>
            <p className="text-white/60 text-xs">
              نحن نرد على جميع الاستفسارات خلال 24 ساعة
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
import { ChevronRight, FileText, AlertCircle, CheckCircle, Scale } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  const sections = [
    {
      icon: CheckCircle,
      title: 'قبول الشروط',
      content: 'باستخدام تطبيق STAR SOUF IMPORT لتصميم بطاقات الأعمال، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على هذه الشروط، يرجى عدم استخدام التطبيق.'
    },
    {
      icon: FileText,
      title: 'استخدام الخدمة',
      content: 'يُسمح لك باستخدام التطبيق لأغراض شخصية ومهنية مشروعة فقط. يجب عليك عدم استخدام التطبيق لأي أنشطة غير قانونية أو غير مصرح بها، وعدم محاولة الوصول غير المصرح به إلى أي جزء من التطبيق.'
    },
    {
      icon: Scale,
      title: 'الملكية الفكرية',
      content: 'جميع حقوق الملكية الفكرية للتطبيق والقوالب والتصاميم مملوكة لـ STAR SOUF IMPORT. يمكنك استخدام البطاقات المصممة لأغراضك الشخصية والمهنية، ولكن لا يمكنك إعادة بيع أو توزيع القوالب نفسها.'
    },
    {
      icon: AlertCircle,
      title: 'إخلاء المسؤولية',
      content: 'يتم توفير التطبيق "كما هو" دون أي ضمانات من أي نوع. نحن لا نضمن أن التطبيق سيكون خالياً من الأخطاء أو متاحاً دون انقطاع. استخدامك للتطبيق يكون على مسؤوليتك الخاصة.'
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
                <FileText className="w-8 h-8 text-[#0a0a0a]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">الشروط والأحكام</h1>
                <p className="text-[#f0e813] text-sm font-medium">اتفاقية استخدام الخدمة</p>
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
            <Scale className="w-5 h-5 text-[#f0e813]" />
            <h2 className="text-white font-bold">مقدمة</h2>
          </div>
          <p className="text-white/70 text-sm leading-relaxed">
            مرحباً بك في STAR SOUF IMPORT. توضح هذه الشروط والأحكام القواعد واللوائح الخاصة باستخدام تطبيق تصميم بطاقات الأعمال. يرجى قراءة هذه الشروط بعناية قبل استخدام الخدمة.
          </p>
          <div className="mt-4 p-3 bg-[#f0e813]/10 border border-[#f0e813]/20 rounded-xl">
            <p className="text-[#f0e813] text-xs font-medium">
              آخر تحديث: فبراير 2026
            </p>
          </div>
        </div>

        {/* Terms Sections */}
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

        {/* Additional Terms */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl mb-6">
          <h2 className="text-white font-bold mb-4">شروط إضافية</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-[#f0e813] font-medium mb-2 text-sm">حسابات المستخدمين</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                أنت مسؤول عن الحفاظ على سرية معلومات حسابك وعن جميع الأنشطة التي تتم من خلال حسابك. يجب عليك إخطارنا فوراً بأي استخدام غير مصرح به لحسابك.
              </p>
            </div>

            <div>
              <h3 className="text-[#f0e813] font-medium mb-2 text-sm">التعديلات على الشروط</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطارك بأي تغييرات جوهرية، وسيشكل استمرارك في استخدام الخدمة قبولاً للشروط المعدلة.
              </p>
            </div>

            <div>
              <h3 className="text-[#f0e813] font-medium mb-2 text-sm">إنهاء الخدمة</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                يمكنك إيقاف استخدام الخدمة في أي وقت بحذف حسابك. نحتفظ بالحق في إنهاء أو تعليق وصولك إلى الخدمة دون إشعار مسبق في حالة انتهاك هذه الشروط.
              </p>
            </div>
          </div>
        </div>

        {/* Acceptance */}
        <div className="bg-gradient-to-br from-[#8a850b]/20 to-[#f0e813]/20 backdrop-blur-md rounded-3xl p-6 border border-[#8a850b]/30">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#f0e813] rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-[#0a0a0a]" />
            </div>
            <h2 className="text-white font-bold">قبول الشروط</h2>
          </div>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            باستخدامك لهذا التطبيق، فإنك تقر بأنك قد قرأت وفهمت ووافقت على الالتزام بهذه الشروط والأحكام.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#f0e813] rounded-full"></div>
            <p className="text-[#f0e813] text-xs font-medium">
              في حالة وجود أي أسئلة، يرجى التواصل معنا
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

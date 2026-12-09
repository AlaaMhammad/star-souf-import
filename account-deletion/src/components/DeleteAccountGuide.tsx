import { User, FileText, CheckCircle, AlertTriangle, Phone, Mail, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/5ead67dd3ad3390c5d31d554968ef3d946553060.png";
import step2Image from "figma:asset/2fe61886f07f68aea49d71a9f96af6fe9e8ae828.png";
import step3Image from "figma:asset/bbd9dd5b31a508e6a0fcf1d042e9a9e0e2cd1e2a.png";
import logoImage from "figma:asset/3f8b7a229249b6d66a4472651d5cc69bf98e2a2d.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة الحساب",
      description: "في أسفل التطبيق، اضغط على أيقونة \"حسابي\" الصفراء (أيقونة المستخدم في أقصى اليسار من شريط التنقل السفلي) للوصول إلى صفحة إدارة حسابك وإعداداتك.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن زر حذف الحساب",
      description: 'في صفحة الإعدادات، قم بالتمرير للأسفل بعد أقسام "معلومات الحساب"، "مركز المساعدة"، "سياسة الخصوصية"، و"الشروط والأحكام". ستجد زر "تسجيل الخروج" الأصفر، وتحته مباشرة زر "حذف الحساب نائياً" باللون الأحمر الداكن مع أيقونة سلة المهملات.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة منبثقة بعنوان "تحذير: حذف الحساب" مع أيقونة تحذير حمراء، وتسألك: "هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وبطاقاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء". اضغط على زر "حذف الحساب" الأحمر لإتمام العملية، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(135deg, #fffbe6 0%, #fff9c4 50%, #ffecb3 100%)' }}>
      {/* Header */}
      <div className="text-white py-16 px-4" style={{ background: 'linear-gradient(135deg, #5a5a2c 0%, #7d7d3d 50%, #d4af37 100%)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <img 
            src={logoImage} 
            alt="STAR SOUF IMPORT Logo" 
            className="w-48 h-48 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl">STAR SOUF IMPORT</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="p-6 rounded-3xl mb-12 flex gap-4" style={{ background: 'linear-gradient(to right, #ffebee, #fce4ec)', borderRight: '4px solid #c62828' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#c62828' }} />
          <div>
            <h3 className="text-lg mb-2" style={{ color: '#b71c1c' }}>تحذير هام</h3>
            <p style={{ color: '#c62828' }}>
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك وبطاقاتك الذكية ومعلوماتك الشخصية بشكل دائم من STAR SOUF IMPORT.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow" style={{ border: '2px solid transparent', backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #5a5a2c, #7d7d3d, #d4af37)', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box' }}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #5a5a2c, #d4af37)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10" style={{ color: '#5a5a2c' }} />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="rounded-3xl p-4 shadow-inner" style={{ background: 'linear-gradient(135deg, #fffbe6, #fff9c4)' }}>
                        <img 
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 animate-bounce" style={{ color: '#5a5a2c' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
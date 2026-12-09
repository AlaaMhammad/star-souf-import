import { User, Briefcase, GraduationCap, Award, Folder, ChevronLeft, Sparkles } from 'lucide-react';
import { CVStepType } from '../App';

interface CVStepSelectionProps {
  onSelectStep: (step: CVStepType) => void;
}

const steps = [
  {
    id: 'personal-info' as CVStepType,
    title: 'المعلومات الشخصية',
    description: 'الاسم، البريد الإلكتروني، رقم الهاتف، العنوان',
    icon: User,
    gradient: 'from-[#9812e0] to-[#7010b0]',
    iconColor: 'text-[#05f224]'
  },
  {
    id: 'experience' as CVStepType,
    title: 'الخبرات العملية',
    description: 'الوظائف السابقة، المسؤوليات، والإنجازات',
    icon: Briefcase,
    gradient: 'from-[#7010b0] to-[#9812e0]',
    iconColor: 'text-[#05f224]'
  },
  {
    id: 'education' as CVStepType,
    title: 'التعليم والمؤهلات',
    description: 'الشهادات الأكاديمية والدورات التدريبية',
    icon: GraduationCap,
    gradient: 'from-[#9812e0] to-[#05f224]',
    iconColor: 'text-white'
  },
  {
    id: 'skills' as CVStepType,
    title: 'المهارات والكفاءات',
    description: 'المهارات التقنية واللغوية والشخصية',
    icon: Award,
    gradient: 'from-[#05f224] to-[#04d920]',
    iconColor: 'text-[#9812e0]'
  },
  {
    id: 'projects' as CVStepType,
    title: 'المشاريع والإنجازات',
    description: 'المشاريع المميزة والجوائز والشهادات',
    icon: Folder,
    gradient: 'from-[#7010b0] to-[#05f224]',
    iconColor: 'text-white'
  }
];

export function CVStepSelection({ onSelectStep }: CVStepSelectionProps) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24" dir="rtl">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#9812e0] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#05f224] rounded-full blur-3xl opacity-20 top-32 -left-32"></div>
        </div>

        <div className="relative z-10 px-6 pt-8 pb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl text-white font-bold mb-2">بناء السيرة الذاتية</h1>
              <p className="text-white/60 text-sm">اختر القسم الذي تريد العمل عليه</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-[#9812e0] to-[#05f224] rounded-2xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="px-6 space-y-4">
        {steps.map((step, index) => (
          <button
            key={step.id}
            onClick={() => onSelectStep(step.id)}
            className="w-full group"
          >
            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-[#9812e0]/50 transition-all hover:shadow-xl hover:shadow-[#9812e0]/20 hover:scale-[1.02] active:scale-[0.98]">
              <div className="flex items-start gap-4">
                {/* Step Number */}
                <div className="flex-shrink-0">
                  <div className={`w-12 h-12 bg-gradient-to-br ${step.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                    <step.icon className={`w-6 h-6 ${step.iconColor}`} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-right">
                  <h3 className="text-lg text-white font-bold mb-1 group-hover:text-[#05f224] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow */}
                <div className="flex-shrink-0 self-center">
                  <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-[#9812e0] transition-all">
                    <ChevronLeft className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
                  </div>
                </div>
              </div>

              {/* Step Number Badge */}
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10">
                    <span className="text-white/70 text-xs">الخطوة {index + 1} من {steps.length}</span>
                  </div>
                </div>
                <div className="text-[#05f224] text-xs font-medium">
                  ابدأ الآن ←
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Tips Section */}
      <div className="px-6 mt-8">
        <div className="bg-gradient-to-r from-[#9812e0]/20 to-[#05f224]/20 border border-[#9812e0]/30 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#9812e0] rounded-xl flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="text-white font-bold mb-2">نصيحة احترافية</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                ابدأ بالمعلومات الشخصية ثم انتقل تدريجياً للأقسام الأخرى. يمكنك حفظ تقدمك والعودة لاحقاً لإكمال سيرتك الذاتية.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

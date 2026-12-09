import { CheckCircle2, Clock, FileEdit, User, Briefcase, GraduationCap, Award, Folder, ChevronLeft, Download, Share2 } from 'lucide-react';
import { CVData, CVStepType } from '../App';

interface CVHistoryProps {
  cvData: CVData[];
  onEditStep: (step: CVStepType) => void;
}

const stepIcons = {
  'personal-info': User,
  'experience': Briefcase,
  'education': GraduationCap,
  'skills': Award,
  'projects': Folder
};

const statusConfig = {
  completed: {
    icon: CheckCircle2,
    text: 'مكتمل',
    color: 'text-[#05f224]',
    bg: 'bg-[#05f224]/20',
    border: 'border-[#05f224]/30'
  },
  'in-progress': {
    icon: Clock,
    text: 'قيد العمل',
    color: 'text-[#9812e0]',
    bg: 'bg-[#9812e0]/20',
    border: 'border-[#9812e0]/30'
  },
  draft: {
    icon: FileEdit,
    text: 'مسودة',
    color: 'text-white/40',
    bg: 'bg-white/5',
    border: 'border-white/10'
  }
};

export function CVHistory({ cvData, onEditStep }: CVHistoryProps) {
  const totalCompletion = cvData.length > 0 
    ? Math.round(cvData.reduce((acc, item) => acc + item.completionPercentage, 0) / cvData.length)
    : 0;

  const completedCount = cvData.filter(item => item.status === 'completed').length;
  const totalSteps = 5; // عدد الخطوات الكلي

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24" dir="rtl">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#9812e0] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#05f224] rounded-full blur-3xl opacity-20 top-32 -left-32"></div>
        </div>

        <div className="relative z-10 px-6 pt-8 pb-8">
          <h1 className="text-3xl text-white font-bold mb-2">سيرتي الذاتية</h1>
          <p className="text-white/60 text-sm mb-6">عرض وإدارة أقسام سيرتك الذاتية</p>

          {/* Overall Progress Card */}
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-white font-bold text-lg mb-1">الإنجاز الكلي</h3>
                <p className="text-white/60 text-sm">{completedCount} من {totalSteps} أقسام مكتملة</p>
              </div>
              <div className="text-4xl font-bold bg-gradient-to-r from-[#9812e0] to-[#05f224] bg-clip-text text-transparent">
                {totalCompletion}%
              </div>
            </div>

            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mb-4">
              <div 
                className="h-full bg-gradient-to-r from-[#9812e0] to-[#05f224] rounded-full transition-all duration-500"
                style={{ width: `${totalCompletion}%` }}
              ></div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button className="flex-1 py-3 bg-gradient-to-r from-[#9812e0] to-[#7010b0] text-white rounded-xl font-medium hover:shadow-xl hover:shadow-[#9812e0]/50 transition-all flex items-center justify-center gap-2">
                <Download className="w-4 h-4" />
                تحميل CV
              </button>
              <button className="flex-1 py-3 bg-white/5 border border-white/20 text-white rounded-xl font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" />
                مشاركة
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CV Sections List */}
      <div className="px-6 space-y-4">
        {cvData.length === 0 ? (
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl p-12 border border-white/10 text-center">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileEdit className="w-10 h-10 text-white/40" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">لم تبدأ بعد</h3>
            <p className="text-white/60 text-sm mb-6">ابدأ ببناء سيرتك الذاتية خطوة بخطوة</p>
            <button 
              onClick={() => onEditStep('personal-info')}
              className="px-6 py-3 bg-gradient-to-r from-[#9812e0] to-[#7010b0] text-white rounded-xl font-medium hover:shadow-xl hover:shadow-[#9812e0]/50 transition-all"
            >
              ابدأ الآن
            </button>
          </div>
        ) : (
          <>
            {cvData.map((item) => {
              const StepIcon = stepIcons[item.stepType];
              const statusInfo = statusConfig[item.status];
              const StatusIcon = statusInfo.icon;

              return (
                <button
                  key={item.id}
                  onClick={() => onEditStep(item.stepType)}
                  className="w-full group"
                >
                  <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/20 hover:border-[#9812e0]/50 transition-all hover:shadow-xl hover:shadow-[#9812e0]/20 hover:scale-[1.02] active:scale-[0.98]">
                    <div className="flex items-start gap-4 mb-4">
                      {/* Icon */}
                      <div className="w-12 h-12 bg-gradient-to-br from-[#9812e0] to-[#7010b0] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                        <StepIcon className="w-6 h-6 text-white" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 text-right">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-white font-bold text-lg mb-1 group-hover:text-[#05f224] transition-colors">
                              {item.title}
                            </h3>
                            <p className="text-white/60 text-sm">آخر تحديث: {item.date}</p>
                          </div>
                          <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-[#9812e0] transition-all">
                            <ChevronLeft className="w-4 h-4 text-white/50 group-hover:text-white" />
                          </div>
                        </div>

                        {/* Status Badge */}
                        <div className="flex items-center gap-2 mb-3">
                          <div className={`px-3 py-1 ${statusInfo.bg} ${statusInfo.border} border rounded-full flex items-center gap-1.5`}>
                            <StatusIcon className={`w-3.5 h-3.5 ${statusInfo.color}`} />
                            <span className={`text-xs font-medium ${statusInfo.color}`}>
                              {statusInfo.text}
                            </span>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-[#9812e0] to-[#05f224] rounded-full transition-all duration-500"
                              style={{ width: `${item.completionPercentage}%` }}
                            ></div>
                          </div>
                          <span className="text-[#05f224] text-sm font-bold min-w-[45px] text-left">
                            {item.completionPercentage}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Data Preview */}
                    {item.stepType === 'personal-info' && item.data.fullName && (
                      <div className="bg-white/5 rounded-xl p-3 border border-white/10 mt-3">
                        <p className="text-white/80 text-sm">
                          <span className="text-white/50">الاسم:</span> {item.data.fullName}
                        </p>
                        {item.data.email && (
                          <p className="text-white/80 text-sm mt-1">
                            <span className="text-white/50">البريد:</span> {item.data.email}
                          </p>
                        )}
                      </div>
                    )}

                    {item.stepType === 'experience' && item.data.experiences?.[0] && (
                      <div className="bg-white/5 rounded-xl p-3 border border-white/10 mt-3">
                        <p className="text-white/80 text-sm">
                          <span className="text-white/50">آخر وظيفة:</span> {item.data.experiences[0].position}
                        </p>
                        {item.data.experiences[0].company && (
                          <p className="text-white/80 text-sm mt-1">
                            <span className="text-white/50">الشركة:</span> {item.data.experiences[0].company}
                          </p>
                        )}
                      </div>
                    )}

                    {item.stepType === 'education' && item.data.education?.[0] && (
                      <div className="bg-white/5 rounded-xl p-3 border border-white/10 mt-3">
                        <p className="text-white/80 text-sm">
                          <span className="text-white/50">المؤهل:</span> {item.data.education[0].degree}
                        </p>
                        {item.data.education[0].institution && (
                          <p className="text-white/80 text-sm mt-1">
                            <span className="text-white/50">الجامعة:</span> {item.data.education[0].institution}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </>
        )}
      </div>

      {/* Tips */}
      {cvData.length > 0 && completedCount < totalSteps && (
        <div className="px-6 mt-6">
          <div className="bg-gradient-to-r from-[#9812e0]/20 to-[#05f224]/20 border border-[#9812e0]/30 rounded-2xl p-6">
            <h4 className="text-white font-bold mb-2 flex items-center gap-2">
              <FileEdit className="w-5 h-5 text-[#05f224]" />
              أكمل سيرتك الذاتية
            </h4>
            <p className="text-white/70 text-sm leading-relaxed">
              لديك {totalSteps - completedCount} أقسام لم تكتمل بعد. أكمل جميع الأقسام للحصول على سيرة ذاتية احترافية متكاملة.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

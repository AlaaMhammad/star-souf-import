import { ArrowRight, Save, User, Briefcase, GraduationCap, Award, Folder, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { CVStepType, CVData } from '../App';

interface CVFormProps {
  stepType: CVStepType;
  onSubmit: (data: Omit<CVData, 'id'>) => void;
  onCancel: () => void;
}

const stepInfo = {
  'personal-info': {
    title: 'المعلومات الشخصية',
    icon: User,
    color: '#9812e0'
  },
  'experience': {
    title: 'الخبرات العملية',
    icon: Briefcase,
    color: '#7010b0'
  },
  'education': {
    title: 'التعليم والمؤهلات',
    icon: GraduationCap,
    color: '#9812e0'
  },
  'skills': {
    title: 'المهارات والكفاءات',
    icon: Award,
    color: '#05f224'
  },
  'projects': {
    title: 'المشاريع والإنجازات',
    icon: Folder,
    color: '#7010b0'
  }
};

export function CVForm({ stepType, onSubmit, onCancel }: CVFormProps) {
  const info = stepInfo[stepType];
  const Icon = info.icon;

  // Personal Info State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [website, setWebsite] = useState('');

  // Experience State
  const [experiences, setExperiences] = useState([
    { position: '', company: '', duration: '', description: '' }
  ]);

  // Education State
  const [education, setEducation] = useState([
    { degree: '', institution: '', year: '', grade: '' }
  ]);

  // Skills State
  const [technicalSkills, setTechnicalSkills] = useState('');
  const [languageSkills, setLanguageSkills] = useState('');
  const [softSkills, setSoftSkills] = useState('');

  // Projects State
  const [projects, setProjects] = useState([
    { title: '', description: '', technologies: '', link: '' }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let data: any = {};
    let completionPercentage = 0;
    
    switch (stepType) {
      case 'personal-info':
        data = { fullName, phone, email, address, linkedin, website };
        completionPercentage = Object.values(data).filter(v => v).length / 6 * 100;
        break;
      case 'experience':
        data = { experiences };
        completionPercentage = experiences.some(e => e.position && e.company) ? 100 : 50;
        break;
      case 'education':
        data = { education };
        completionPercentage = education.some(e => e.degree && e.institution) ? 100 : 50;
        break;
      case 'skills':
        data = { technicalSkills, languageSkills, softSkills };
        completionPercentage = [technicalSkills, languageSkills, softSkills].filter(s => s).length / 3 * 100;
        break;
      case 'projects':
        data = { projects };
        completionPercentage = projects.some(p => p.title && p.description) ? 100 : 50;
        break;
    }

    onSubmit({
      stepType,
      date: new Date().toISOString().split('T')[0],
      status: completionPercentage === 100 ? 'completed' : completionPercentage > 50 ? 'in-progress' : 'draft',
      title: info.title,
      data,
      completionPercentage: Math.round(completionPercentage)
    });
  };

  const addExperience = () => {
    setExperiences([...experiences, { position: '', company: '', duration: '', description: '' }]);
  };

  const removeExperience = (index: number) => {
    setExperiences(experiences.filter((_, i) => i !== index));
  };

  const addEducation = () => {
    setEducation([...education, { degree: '', institution: '', year: '', grade: '' }]);
  };

  const removeEducation = (index: number) => {
    setEducation(education.filter((_, i) => i !== index));
  };

  const addProject = () => {
    setProjects([...projects, { title: '', description: '', technologies: '', link: '' }]);
  };

  const removeProject = (index: number) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24" dir="rtl">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#9812e0] rounded-full blur-3xl opacity-20 -top-32 -right-32"></div>
        </div>

        <div className="relative z-10 px-6 pt-8 pb-6">
          <button
            onClick={onCancel}
            className="mb-6 flex items-center gap-2 text-white/60 hover:text-white transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>

          <div className="flex items-center gap-4 mb-4">
            <div 
              className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl"
              style={{ backgroundColor: info.color }}
            >
              <Icon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl text-white font-bold">{info.title}</h1>
              <p className="text-white/60 text-sm">املأ البيانات المطلوبة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-6 space-y-6">
        {/* Personal Info Fields */}
        {stepType === 'personal-info' && (
          <>
            <div className="space-y-4">
              <div>
                <label className="block text-white/80 text-sm mb-2 font-medium">الاسم الكامل *</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                  placeholder="أحمد محمد السعيد"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/80 text-sm mb-2 font-medium">رقم الهاتف *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                    placeholder="+966501234567"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2 font-medium">البريد الإلكتروني *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                    placeholder="ahmed@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/80 text-sm mb-2 font-medium">العنوان</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                  placeholder="الرياض، المملكة العربية السعودية"
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm mb-2 font-medium">LinkedIn</label>
                <input
                  type="url"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                  placeholder="https://linkedin.com/in/username"
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm mb-2 font-medium">الموقع الشخصي</label>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                  placeholder="https://yourwebsite.com"
                />
              </div>
            </div>
          </>
        )}

        {/* Experience Fields */}
        {stepType === 'experience' && (
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-bold">الخبرة {index + 1}</h3>
                  {experiences.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeExperience(index)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">المسمى الوظيفي *</label>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => {
                      const newExps = [...experiences];
                      newExps[index].position = e.target.value;
                      setExperiences(newExps);
                    }}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                    placeholder="مدير مشروع"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">اسم الشركة *</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => {
                      const newExps = [...experiences];
                      newExps[index].company = e.target.value;
                      setExperiences(newExps);
                    }}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                    placeholder="شركة البناء الحديثة"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">المدة</label>
                  <input
                    type="text"
                    value={exp.duration}
                    onChange={(e) => {
                      const newExps = [...experiences];
                      newExps[index].duration = e.target.value;
                      setExperiences(newExps);
                    }}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                    placeholder="2020 - 2026"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">الوصف والمسؤوليات</label>
                  <textarea
                    value={exp.description}
                    onChange={(e) => {
                      const newExps = [...experiences];
                      newExps[index].description = e.target.value;
                      setExperiences(newExps);
                    }}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                    placeholder="وصف المهام والإنجازات..."
                  />
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addExperience}
              className="w-full py-4 bg-white/5 border-2 border-dashed border-white/20 rounded-2xl text-[#05f224] font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              إضافة خبرة أخرى
            </button>
          </div>
        )}

        {/* Education Fields */}
        {stepType === 'education' && (
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-bold">المؤهل {index + 1}</h3>
                  {education.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeEducation(index)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">الدرجة العلمية *</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => {
                      const newEdu = [...education];
                      newEdu[index].degree = e.target.value;
                      setEducation(newEdu);
                    }}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                    placeholder="بكالوريوس هندسة مدنية"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">الجامعة/المؤسسة *</label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => {
                      const newEdu = [...education];
                      newEdu[index].institution = e.target.value;
                      setEducation(newEdu);
                    }}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                    placeholder="جامعة الملك سعود"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/80 text-sm mb-2">سنة التخرج</label>
                    <input
                      type="text"
                      value={edu.year}
                      onChange={(e) => {
                        const newEdu = [...education];
                        newEdu[index].year = e.target.value;
                        setEducation(newEdu);
                      }}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                      placeholder="2020"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm mb-2">التقدير</label>
                    <input
                      type="text"
                      value={edu.grade}
                      onChange={(e) => {
                        const newEdu = [...education];
                        newEdu[index].grade = e.target.value;
                        setEducation(newEdu);
                      }}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                      placeholder="ممتاز"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addEducation}
              className="w-full py-4 bg-white/5 border-2 border-dashed border-white/20 rounded-2xl text-[#05f224] font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              إضافة مؤهل آخر
            </button>
          </div>
        )}

        {/* Skills Fields */}
        {stepType === 'skills' && (
          <div className="space-y-4">
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">المهارات التقنية</label>
              <textarea
                value={technicalSkills}
                onChange={(e) => setTechnicalSkills(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                placeholder="مثال: Python, JavaScript, React, Node.js"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">المهارات اللغوية</label>
              <textarea
                value={languageSkills}
                onChange={(e) => setLanguageSkills(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                placeholder="مثال: العربية (لغة أم)، الإنجليزية (متقدم)، الفرنسية (متوسط)"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">المهارات الشخصية</label>
              <textarea
                value={softSkills}
                onChange={(e) => setSoftSkills(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                placeholder="مثال: القيادة، العمل الجماعي، حل المشكلات، التواصل الفعال"
              />
            </div>
          </div>
        )}

        {/* Projects Fields */}
        {stepType === 'projects' && (
          <div className="space-y-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-bold">المشروع {index + 1}</h3>
                  {projects.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeProject(index)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">اسم المشروع *</label>
                  <input
                    type="text"
                    value={project.title}
                    onChange={(e) => {
                      const newProjects = [...projects];
                      newProjects[index].title = e.target.value;
                      setProjects(newProjects);
                    }}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                    placeholder="تطبيق إدارة المشاريع"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">الوصف *</label>
                  <textarea
                    value={project.description}
                    onChange={(e) => {
                      const newProjects = [...projects];
                      newProjects[index].description = e.target.value;
                      setProjects(newProjects);
                    }}
                    required
                    rows={3}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40 resize-none"
                    placeholder="وصف المشروع والدور الذي قمت به..."
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">التقنيات المستخدمة</label>
                  <input
                    type="text"
                    value={project.technologies}
                    onChange={(e) => {
                      const newProjects = [...projects];
                      newProjects[index].technologies = e.target.value;
                      setProjects(newProjects);
                    }}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                    placeholder="React, Node.js, MongoDB"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">رابط المشروع</label>
                  <input
                    type="url"
                    value={project.link}
                    onChange={(e) => {
                      const newProjects = [...projects];
                      newProjects[index].link = e.target.value;
                      setProjects(newProjects);
                    }}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#9812e0] text-white placeholder-white/40"
                    placeholder="https://github.com/username/project"
                  />
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addProject}
              className="w-full py-4 bg-white/5 border-2 border-dashed border-white/20 rounded-2xl text-[#05f224] font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              إضافة مشروع آخر
            </button>
          </div>
        )}

        {/* Submit Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-4 bg-white/5 text-white rounded-2xl font-medium hover:bg-white/10 transition-all border border-white/10"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="flex-1 py-4 bg-gradient-to-r from-[#9812e0] to-[#7010b0] text-white rounded-2xl font-bold hover:shadow-xl hover:shadow-[#9812e0]/50 transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            حفظ البيانات
          </button>
        </div>
      </form>
    </div>
  );
}

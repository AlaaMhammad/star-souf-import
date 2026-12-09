import { useState } from 'react';
import { User, Mail, Lock, Eye, EyeOff, ChevronRight, CheckCircle } from 'lucide-react';
import logoImage from 'figma:asset/ed5d60cfe75230df671a0ee4eb65dd0f386bcd7b.png';
import { User as UserType } from '../App';

interface SignUpProps {
  onSignUp: (user: UserType) => void;
  onBack: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.name.trim()) {
      newErrors.name = 'الاسم مطلوب';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'البريد الإلكتروني مطلوب';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صالح';
    }

    if (!formData.password) {
      newErrors.password = 'كلمة المرور مطلوبة';
    } else if (formData.password.length < 6) {
      newErrors.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'كلمات المرور غير متطابقة';
    }

    if (!acceptTerms) {
      newErrors.terms = 'يجب الموافقة على الشروط والأحكام';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    setTimeout(() => {
      const newUser: UserType = {
        name: formData.name,
        email: formData.email,
        photoURL: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop'
      };
      onSignUp(newUser);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-[#8a850b] rounded-full blur-3xl opacity-20 -top-48 -right-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-[#f0e813] rounded-full blur-3xl opacity-20 -bottom-48 -left-48 animate-pulse delay-1000"></div>
      </div>

      <div className="w-full max-w-md relative z-10 my-8">
        <button
          onClick={onBack}
          className="mb-8 text-[#f0e813] hover:text-white flex items-center gap-2 transition-colors bg-white/5 backdrop-blur-sm rounded-2xl px-5 py-3 border border-white/10 font-medium group"
        >
          <ChevronRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>رجوع</span>
        </button>

        {/* Logo Section */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#8a850b] to-[#f0e813] rounded-3xl blur-xl opacity-50"></div>
              <img 
                src={logoImage} 
                alt="STAR SOUF IMPORT Logo" 
                className="relative w-24 h-24 rounded-3xl shadow-2xl"
              />
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-2">
            <span className="bg-gradient-to-r from-[#f0e813] to-[#8a850b] bg-clip-text text-transparent">
              إنشاء حساب جديد
            </span>
          </h1>
          <p className="text-white/70 text-sm">ابدأ رحلتك في تصميم بطاقات الأعمال</p>
        </div>

        {/* Sign Up Card */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Field */}
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">الاسم الكامل</label>
              <div className="relative">
                <User className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full pr-12 pl-4 py-4 bg-white/5 border rounded-2xl focus:outline-none text-white placeholder-white/40 transition-all ${
                    errors.name ? 'border-red-500' : 'border-white/20 focus:border-[#8a850b]'
                  }`}
                  placeholder="أحمد محمد"
                />
              </div>
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full pr-12 pl-4 py-4 bg-white/5 border rounded-2xl focus:outline-none text-white placeholder-white/40 transition-all ${
                    errors.email ? 'border-red-500' : 'border-white/20 focus:border-[#8a850b]'
                  }`}
                  placeholder="your@email.com"
                />
              </div>
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={`w-full pr-12 pl-12 py-4 bg-white/5 border rounded-2xl focus:outline-none text-white placeholder-white/40 transition-all ${
                    errors.password ? 'border-red-500' : 'border-white/20 focus:border-[#8a850b]'
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">تأكيد كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className={`w-full pr-12 pl-12 py-4 bg-white/5 border rounded-2xl focus:outline-none text-white placeholder-white/40 transition-all ${
                    errors.confirmPassword ? 'border-red-500' : 'border-white/20 focus:border-[#8a850b]'
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>

            {/* Terms and Conditions */}
            <div>
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center mt-0.5">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="sr-only"
                  />
                  <div className={`w-6 h-6 rounded-lg border-2 transition-all ${
                    acceptTerms 
                      ? 'bg-[#8a850b] border-[#8a850b]' 
                      : 'bg-white/5 border-white/20 group-hover:border-[#8a850b]/50'
                  }`}>
                    {acceptTerms && <CheckCircle className="w-6 h-6 text-white" />}
                  </div>
                </div>
                <span className="text-white/80 text-sm leading-relaxed">
                  أوافق على{' '}
                  <button type="button" onClick={onTerms} className="text-[#f0e813] hover:underline">
                    الشروط والأحكام
                  </button>
                  {' '}و{' '}
                  <button type="button" onClick={onPrivacy} className="text-[#f0e813] hover:underline">
                    سياسة الخصوصية
                  </button>
                </span>
              </label>
              {errors.terms && <p className="text-red-400 text-xs mt-1">{errors.terms}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-[#8a850b] to-[#6a650b] text-white rounded-2xl font-bold hover:shadow-2xl hover:shadow-[#8a850b]/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  جاري إنشاء الحساب...
                </div>
              ) : (
                'إنشاء الحساب'
              )}
            </button>
          </form>

          {/* Sign In Link */}
          <div className="mt-8 text-center">
            <p className="text-white/60 text-sm">
              لديك حساب بالفعل؟{' '}
              <button
                onClick={onBack}
                className="text-[#f0e813] font-bold hover:underline"
              >
                تسجيل الدخول
              </button>
            </p>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-[#f0e813]/10 border border-[#f0e813]/20 rounded-2xl p-4 backdrop-blur-sm">
          <p className="text-xs text-white/70 text-center leading-relaxed">
            🔒 معلوماتك محمية بالكامل ومشفرة. نحن نحترم خصوصيتك ولا نشارك بياناتك مع أي طرف ثالث.
          </p>
        </div>
      </div>
    </div>
  );
}

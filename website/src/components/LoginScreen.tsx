import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, CreditCard } from 'lucide-react';
import logoImage from 'figma:asset/ed5d60cfe75230df671a0ee4eb65dd0f386bcd7b.png';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      onLogin(email, password);
      setIsLoading(false);
    }, 1000);
  };

  const handleDemoLogin = () => {
    setEmail('demo@starsoufimport.shop');
    setPassword('demo123');
    setTimeout(() => {
      onLogin('demo@starsoufimport.shop', 'demo123');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-[#8a850b] rounded-full blur-3xl opacity-20 -top-48 -right-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-[#f0e813] rounded-full blur-3xl opacity-20 -bottom-48 -left-48 animate-pulse delay-1000"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo Section */}
        <div className="text-center mb-12">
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
              STAR SOUF IMPORT
            </span>
          </h1>
          <p className="text-white/80 text-base font-medium">مصمم بطاقات الأعمال الفوري 🪪</p>
        </div>

        {/* Login Card */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/20">
          <h2 className="text-2xl text-white font-bold mb-2 text-center">مرحباً بعودتك</h2>
          <p className="text-white/60 text-sm mb-8 text-center">سجل الدخول لمتابعة تصميم بطاقاتك</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-12 pl-4 py-4 bg-white/5 border border-white/20 rounded-2xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40 transition-all"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-white/80 text-sm mb-2 font-medium">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-12 pl-12 py-4 bg-white/5 border border-white/20 rounded-2xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40 transition-all"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-left">
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-[#f0e813] text-sm hover:underline font-medium"
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-[#8a850b] to-[#6a650b] text-white rounded-2xl font-bold hover:shadow-2xl hover:shadow-[#8a850b]/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  جاري تسجيل الدخول...
                </>
              ) : (
                'تسجيل الدخول'
              )}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <p className="text-white/60 text-sm">
              ليس لديك حساب؟{' '}
              <button
                onClick={onSignUp}
                className="text-[#f0e813] font-bold hover:underline"
              >
                أنشئ حساب جديد
              </button>
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center">
            <div className="w-10 h-10 bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-xl flex items-center justify-center mx-auto mb-2">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <p className="text-white/80 text-xs font-medium">بطاقة احترافية</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center">
            <div className="w-10 h-10 bg-gradient-to-br from-[#6a650b] to-[#f0e813] rounded-xl flex items-center justify-center mx-auto mb-2">
              <span className="text-white text-lg">🚀</span>
            </div>
            <p className="text-white/80 text-xs font-medium">سهل الاستخدام</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center">
            <div className="w-10 h-10 bg-gradient-to-br from-[#f0e813] to-[#d0c813] rounded-xl flex items-center justify-center mx-auto mb-2">
              <span className="text-white text-lg">⚡</span>
            </div>
            <p className="text-white/80 text-xs font-medium">تصميم فوري</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center space-y-2">
          <div className="flex items-center justify-center gap-3 text-white/40 text-xs">
            <button onClick={onPrivacy} className="hover:text-[#f0e813] transition-colors">
              سياسة الخصوصية
            </button>
            <span>•</span>
            <button onClick={onTerms} className="hover:text-[#f0e813] transition-colors">
              الشروط والأحكام
            </button>
          </div>
          <p className="text-white/40 text-xs">
            © 2026 STAR SOUF IMPORT
          </p>
          <p className="text-white/30 text-xs">
            starsoufimport.shop
          </p>
        </div>
      </div>
    </div>
  );
}
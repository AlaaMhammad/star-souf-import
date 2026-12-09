import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, MessageCircle, Globe } from 'lucide-react';
import logoImage from 'figma:asset/ed5d60cfe75230df671a0ee4eb65dd0f386bcd7b.png';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3">
              <img src={logoImage} alt="STAR SOUF IMPORT" className="w-10 h-10 rounded-xl" />
              <div>
                <h1 className="text-lg font-bold text-[#f0e813]">STAR SOUF IMPORT</h1>
                <p className="text-xs text-white/60">مصمم البطاقات الفوري</p>
              </div>
            </Link>
            
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-white/80 hover:text-[#f0e813] transition-colors">الرئيسية</Link>
              <Link to="/blog" className="text-white/80 hover:text-[#f0e813] transition-colors">المدونة</Link>
              <Link to="/contact" className="text-[#f0e813] font-bold">تواصل معنا</Link>
              <Link 
                to="/app"
                className="bg-gradient-to-r from-[#8a850b] to-[#6a650b] text-white px-6 py-2 rounded-xl hover:shadow-lg hover:shadow-[#8a850b]/50 transition-all font-medium"
              >
                دخول التطبيق
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#8a850b]/20 border border-[#8a850b]/30 rounded-full px-4 py-2 mb-6">
              <MessageCircle className="w-4 h-4 text-[#f0e813]" />
              <span className="text-[#f0e813] text-sm font-medium">تواصل معنا</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              نحن هنا لمساعدتك
            </h1>
            <p className="text-xl text-white/70">
              لديك سؤال أو استفسار؟ تواصل معنا وسنرد عليك في أقرب وقت ممكن
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6"
              >
                <h3 className="text-2xl font-bold text-white mb-6">معلومات التواصل</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-[#f0e813]" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">البريد الإلكتروني</h4>
                      <a href="mailto:info@starsoufimport.shop" className="text-white/70 hover:text-[#f0e813] transition-colors">
                        info@starsoufimport.shop
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-[#f0e813]" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">الهاتف</h4>
                      <a href="tel:+966501234567" className="text-white/70 hover:text-[#f0e813] transition-colors">
                        +966 50 123 4567
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-[#f0e813]" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">الموقع</h4>
                      <p className="text-white/70">
                        المملكة العربية السعودية
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Globe className="w-6 h-6 text-[#f0e813]" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">الموقع الإلكتروني</h4>
                      <a href="https://starsoufimport.shop" className="text-white/70 hover:text-[#f0e813] transition-colors">
                        starsoufimport.shop
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Hoska Dev Info */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-3xl p-6"
              >
                <h3 className="text-xl font-bold text-white mb-3">تطوير بواسطة</h3>
                <p className="text-white/80 mb-4">
                  هذا التطبيق تم تطويره بواسطة Hoska Dev - خبراء تطوير التطبيقات والمواقع
                </p>
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform"
                >
                  زر موقع Hoska Dev
                  <Globe className="w-4 h-4" />
                </a>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-6">أرسل لنا رسالة</h3>

                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-500/20 border border-green-500/30 rounded-2xl p-4 mb-6 flex items-center gap-3"
                  >
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <div>
                      <h4 className="text-green-400 font-bold">تم الإرسال بنجاح!</h4>
                      <p className="text-white/70 text-sm">سنتواصل معك قريباً</p>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/80 font-medium mb-2">
                        الاسم الكامل *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 bg-white/5 border border-white/20 rounded-2xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40 transition-all"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 font-medium mb-2">
                        البريد الإلكتروني *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 bg-white/5 border border-white/20 rounded-2xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40 transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/80 font-medium mb-2">
                        رقم الهاتف
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-4 bg-white/5 border border-white/20 rounded-2xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40 transition-all"
                        placeholder="+966 50 123 4567"
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 font-medium mb-2">
                        الموضوع *
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 bg-white/5 border border-white/20 rounded-2xl focus:outline-none focus:border-[#8a850b] text-white transition-all"
                      >
                        <option value="" className="bg-[#1a1a1a]">اختر الموضوع</option>
                        <option value="general" className="bg-[#1a1a1a]">استفسار عام</option>
                        <option value="support" className="bg-[#1a1a1a]">دعم فني</option>
                        <option value="business" className="bg-[#1a1a1a]">استفسار تجاري</option>
                        <option value="partnership" className="bg-[#1a1a1a]">شراكة</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/80 font-medium mb-2">
                      الرسالة *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-4 bg-white/5 border border-white/20 rounded-2xl focus:outline-none focus:border-[#8a850b] text-white placeholder-white/40 transition-all resize-none"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-[#8a850b] to-[#6a650b] text-white px-8 py-4 rounded-2xl font-bold hover:shadow-2xl hover:shadow-[#8a850b]/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        جاري الإرسال...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        إرسال الرسالة
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-[#f0e813] mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">موقعنا</h3>
              <p className="text-white/60">المملكة العربية السعودية</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/5 border-t border-white/10 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white/60 text-sm mb-2">
            © 2026 STAR SOUF IMPORT - جميع الحقوق محفوظة
          </p>
          <p className="text-white/40 text-xs">
            Powered by <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#f0e813] hover:underline">Hoska Dev</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
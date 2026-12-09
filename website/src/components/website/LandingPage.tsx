import { Link } from 'react-router';
import { motion } from 'motion/react';
import { 
  CreditCard, 
  Smartphone, 
  Star, 
  Users, 
  Zap, 
  Download,
  ArrowRight,
  CheckCircle,
  MessageCircle,
  BookOpen,
  Sparkles,
  TrendingUp,
  Award,
  Globe
} from 'lucide-react';
import logoImage from 'figma:asset/ed5d60cfe75230df671a0ee4eb65dd0f386bcd7b.png';
import heroImage from 'figma:asset/e61260caf325fc504d065d3a476ce9ba4c735bb1.png';

export function LandingPage() {
  const features = [
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: '6 أنواع بطاقات',
      description: 'بطاقات أعمال متنوعة لكل احتياجاتك'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'تصميم فوري',
      description: 'صمم بطاقتك في دقائق معدودة'
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'واجهة عصرية',
      description: 'تصميم حديث وسهل الاستخدام'
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: 'جودة احترافية',
      description: 'تصاميم راقية ومميزة'
    }
  ];

  const testimonials = [
    {
      name: 'أحمد العلي',
      role: 'مدير مبيعات',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      text: 'أفضل تطبيق لتصميم بطاقات الأعمال! سهل الاستخدام والنتائج احترافية جداً.'
    },
    {
      name: 'فاطمة محمد',
      role: 'صاحبة أعمال',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      text: 'وفر علي الكثير من الوقت والمال. أنصح به كل رائد أعمال!'
    },
    {
      name: 'خالد السعيد',
      role: 'مستشار تسويق',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
      text: 'التصاميم رائعة والخيارات كثيرة. تطبيق يستحق 5 نجوم!'
    }
  ];

  const stats = [
    { number: '50,000+', label: 'مستخدم نشط' },
    { number: '100,000+', label: 'بطاقة مصممة' },
    { number: '4.8', label: 'تقييم المستخدمين' },
    { number: '24/7', label: 'دعم فني' }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img src={logoImage} alt="STAR SOUF IMPORT" className="w-10 h-10 rounded-xl" />
              <div>
                <h1 className="text-lg font-bold text-[#f0e813]">STAR SOUF IMPORT</h1>
                <p className="text-xs text-white/60">مصمم البطاقات الفوري</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-white/80 hover:text-[#f0e813] transition-colors">المميزات</a>
              <Link to="/blog" className="text-white/80 hover:text-[#f0e813] transition-colors">المدونة</Link>
              <Link to="/contact" className="text-white/80 hover:text-[#f0e813] transition-colors">تواصل معنا</Link>
              <Link 
                to="/app"
                className="bg-gradient-to-r from-[#8a850b] to-[#6a650b] text-white px-6 py-2 rounded-xl hover:shadow-lg hover:shadow-[#8a850b]/50 transition-all font-medium"
              >
                دخول التطبيق
              </Link>
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden">
              <Link 
                to="/app"
                className="bg-gradient-to-r from-[#8a850b] to-[#6a650b] text-white px-4 py-2 rounded-xl text-sm font-medium"
              >
                الدخول
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#8a850b] rounded-full blur-3xl opacity-20 -top-48 -right-48 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#f0e813] rounded-full blur-3xl opacity-20 -bottom-48 -left-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#8a850b]/20 border border-[#8a850b]/30 rounded-full px-4 py-2 mb-6">
                <Sparkles className="w-4 h-4 text-[#f0e813]" />
                <span className="text-[#f0e813] text-sm font-medium">مدعوم بتقنية Hoska Dev</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                صمم بطاقات أعمالك
                <span className="block bg-gradient-to-r from-[#f0e813] to-[#8a850b] bg-clip-text text-transparent">
                  بكل احترافية
                </span>
              </h1>

              <p className="text-xl text-white/70 mb-8 leading-relaxed">
                أنشئ بطاقات أعمال احترافية بسهولة وسرعة. اختر من 6 أنواع مختلفة، خصص التصميم، واحصل على نتيجة مذهلة في دقائق.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/app"
                  className="group bg-gradient-to-r from-[#8a850b] to-[#6a650b] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#8a850b]/50 transition-all flex items-center justify-center gap-2"
                >
                  ابدأ التصميم الآن
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <a
                  href="#features"
                  className="bg-white/5 border-2 border-white/20 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                >
                  اكتشف المزيد
                </a>
              </div>

              <div className="mt-8 flex items-center gap-6">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] bg-gradient-to-br from-[#8a850b] to-[#6a650b]" />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-[#f0e813] text-[#f0e813]" />
                    ))}
                  </div>
                  <p className="text-white/60 text-sm">+50,000 مستخدم راضٍ</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#8a850b] to-[#f0e813] rounded-3xl blur-2xl opacity-30"></div>
                <img 
                  src={heroImage}
                  alt="بطاقة أعمال احترافية"
                  className="relative rounded-3xl shadow-2xl border border-white/10"
                />
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-6 bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-2xl p-4 shadow-2xl border border-[#f0e813]/20"
              >
                <CheckCircle className="w-8 h-8 text-[#f0e813]" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-6 -left-6 bg-gradient-to-br from-[#6a650b] to-[#8a850b] rounded-2xl p-4 shadow-2xl border border-[#f0e813]/20"
              >
                <Star className="w-8 h-8 text-[#f0e813] fill-[#f0e813]" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-[#8a850b] to-[#6a650b]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-[#f0e813] mb-2">
                  {stat.number}
                </div>
                <div className="text-white/80 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-[#8a850b]/20 border border-[#8a850b]/30 rounded-full px-4 py-2 mb-4">
              <Award className="w-4 h-4 text-[#f0e813]" />
              <span className="text-[#f0e813] text-sm font-medium">المميزات</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              ما يميزنا؟
            </h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              نقدم لك أفضل الأدوات لإنشاء بطاقات أعمال احترافية بسهولة وسرعة
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 hover:bg-white/10 hover:border-[#8a850b]/50 transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <div className="text-[#f0e813]">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-white/60">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-[#8a850b]/20 border border-[#8a850b]/30 rounded-full px-4 py-2 mb-4">
              <Users className="w-4 h-4 text-[#f0e813]" />
              <span className="text-[#f0e813] text-sm font-medium">آراء العملاء</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              ماذا يقول مستخدمونا
            </h2>
            <p className="text-xl text-white/60">
              اكتشف تجارب العملاء الذين استخدموا تطبيقنا
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-5 h-5 fill-[#f0e813] text-[#f0e813]" />
                  ))}
                </div>
                <p className="text-white/80 mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full border-2 border-[#8a850b]"
                  />
                  <div>
                    <div className="text-white font-bold">{testimonial.name}</div>
                    <div className="text-white/60 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-3xl p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute w-64 h-64 bg-[#f0e813] rounded-full -top-32 -right-32"></div>
              <div className="absolute w-64 h-64 bg-[#f0e813] rounded-full -bottom-32 -left-32"></div>
            </div>

            <div className="relative z-10 text-center">
              <Download className="w-16 h-16 text-[#f0e813] mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                حمّل التطبيق الآن
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                ابدأ بتصميم بطاقات أعمالك الاحترافية على جوالك. متوفر قريباً على iOS و Android
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-[#0a0a0a] px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2">
                  <span>قريباً على</span>
                  <span className="font-bold">App Store</span>
                </button>
                <button className="bg-white text-[#0a0a0a] px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2">
                  <span>قريباً على</span>
                  <span className="font-bold">Google Play</span>
                </button>
              </div>

              <p className="text-white/60 text-sm mt-6">
                استخدم النسخة الويب الآن: <Link to="/app" className="text-[#f0e813] hover:underline font-medium">الدخول للتطبيق</Link>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-20 px-4 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-[#8a850b]/20 border border-[#8a850b]/30 rounded-full px-4 py-2 mb-4">
              <BookOpen className="w-4 h-4 text-[#f0e813]" />
              <span className="text-[#f0e813] text-sm font-medium">المدونة</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              آخر مقالاتنا التقنية
            </h2>
            <p className="text-xl text-white/60">
              مقالات متخصصة في البرمجة وتطوير التطبيقات من <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#f0e813] hover:underline">Hoska Dev</a>
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              {
                title: 'تطوير تطبيقات الويب الحديثة',
                category: 'تطوير الويب',
                readTime: '15 دقيقة'
              },
              {
                title: 'تطوير تطبيقات الموبايل بـ React Native',
                category: 'تطوير التطبيقات',
                readTime: '18 دقيقة'
              },
              {
                title: 'مبادئ تصميم UI/UX',
                category: 'التصميم',
                readTime: '20 دقيقة'
              }
            ].map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-[#8a850b]/50 transition-all"
              >
                <div className="h-48 bg-gradient-to-br from-[#8a850b] to-[#6a650b] relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="bg-[#f0e813] text-[#0a0a0a] px-3 py-1 rounded-full text-xs font-bold">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#f0e813] transition-colors">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-2 text-white/60 text-sm">
                    <BookOpen className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#8a850b] to-[#6a650b] text-white px-8 py-4 rounded-2xl font-bold hover:shadow-2xl hover:shadow-[#8a850b]/50 transition-all"
            >
              اقرأ المزيد من المقالات
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <TrendingUp className="w-16 h-16 text-[#f0e813] mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              جاهز للبدء؟
            </h2>
            <p className="text-xl text-white/60 mb-8 max-w-2xl mx-auto">
              انضم إلى آلاف المستخدمين الذين يصممون بطاقات أعمالهم بطريقة احترافية
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/app"
                className="group bg-gradient-to-r from-[#8a850b] to-[#6a650b] text-white px-10 py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:shadow-[#8a850b]/50 transition-all flex items-center justify-center gap-2"
              >
                ابدأ مجاناً الآن
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/contact"
                className="group bg-white/5 border-2 border-white/20 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-6 h-6" />
                تواصل معنا
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/5 border-t border-white/10 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logoImage} alt="STAR SOUF IMPORT" className="w-12 h-12 rounded-xl" />
                <div>
                  <h3 className="text-white font-bold">STAR SOUF IMPORT</h3>
                  <p className="text-white/60 text-xs">مصمم البطاقات الفوري</p>
                </div>
              </div>
              <p className="text-white/60 text-sm">
                نوفر لك أفضل الأدوات لتصميم بطاقات أعمال احترافية بسهولة وسرعة
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="text-white/60 hover:text-[#f0e813] transition-colors">المميزات</a></li>
                <li><Link to="/blog" className="text-white/60 hover:text-[#f0e813] transition-colors">المدونة</Link></li>
                <li><Link to="/contact" className="text-white/60 hover:text-[#f0e813] transition-colors">تواصل معنا</Link></li>
                <li><Link to="/app" className="text-white/60 hover:text-[#f0e813] transition-colors">دخول التطبيق</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">تطوير بواسطة</h4>
              <div className="space-y-3">
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#f0e813] hover:text-[#8a850b] transition-colors group"
                >
                  <Globe className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span className="font-medium">Hoska Dev</span>
                </a>
                <p className="text-white/60 text-sm">
                  شريكك في التحول الرقمي وتطوير الحلول البرمجية المتقدمة
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">تابعنا</h4>
              <div className="space-y-2">
                <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#f0e813] transition-colors block">Twitter</a>
                <a href="https://linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#f0e813] transition-colors block">LinkedIn</a>
                <a href="https://instagram.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#f0e813] transition-colors block">Instagram</a>
                <a href="https://github.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#f0e813] transition-colors block">GitHub</a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-white/60 text-sm mb-2">
              © 2026 STAR SOUF IMPORT - جميع الحقوق محفوظة
            </p>
            <p className="text-white/40 text-xs">
              Powered by <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#f0e813] hover:underline">Hoska Dev</a> - starsoufimport.shop
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
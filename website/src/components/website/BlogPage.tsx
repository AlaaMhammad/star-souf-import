import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Clock, Tag, Calendar } from 'lucide-react';
import logoImage from 'figma:asset/ed5d60cfe75230df671a0ee4eb65dd0f386bcd7b.png';
import { blogPosts } from '../../data/blogData';

export function BlogPage() {
  const navigate = useNavigate();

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
              <Link to="/blog" className="text-[#f0e813] font-bold">المدونة</Link>
              <Link to="/contact" className="text-white/80 hover:text-[#f0e813] transition-colors">تواصل معنا</Link>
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
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              المدونة التقنية
            </h1>
            <p className="text-xl text-white/70 mb-4">
              مقالات متخصصة في تطوير التطبيقات والبرمجة الحديثة
            </p>
            <p className="text-white/60">
              بالتعاون مع <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#f0e813] hover:underline font-medium">Hoska Dev</a>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-[#8a850b]/50 transition-all hover:scale-105"
              >
                <Link to={`/blog/${post.slug}`} className="block">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-[#8a850b] text-white px-3 py-1 rounded-full text-xs font-bold">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-[#f0e813] transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    
                    <p className="text-white/70 mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center gap-4 text-white/50 text-sm mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <span className="text-white/60 text-sm">بواسطة {post.author}</span>
                      <ArrowRight className="w-5 h-5 text-[#f0e813] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Hoska Dev CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-3xl p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              هل تحتاج لتطوير تطبيقك القادم؟
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Hoska Dev توفر لك خدمات تطوير التطبيقات والمواقع الإلكترونية بأعلى جودة واحترافية
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#0a0a0a] px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform"
              >
                زر موقع Hoska Dev
              </a>
              <Link
                to="/contact"
                className="bg-white/10 border-2 border-white text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/20 transition-all"
              >
                تواصل معنا
              </Link>
            </div>
          </motion.div>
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
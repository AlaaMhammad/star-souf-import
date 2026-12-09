import { Link, useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Clock, Calendar, Share2, BookOpen, ExternalLink } from 'lucide-react';
import logoImage from 'figma:asset/ed5d60cfe75230df671a0ee4eb65dd0f386bcd7b.png';
import { blogPosts } from '../../data/blogData';

export function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">المقال غير موجود</h1>
          <Link to="/blog" className="text-[#f0e813] hover:underline">العودة للمدونة</Link>
        </div>
      </div>
    );
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };

  // Simple markdown-like parser for content
  const renderContent = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, index) => {
      // Headers
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-2xl font-bold text-[#f0e813] mt-8 mb-4">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={index} className="text-3xl font-bold text-white mt-10 mb-5">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('# ')) {
        return <h1 key={index} className="text-4xl font-bold text-white mt-12 mb-6">{line.replace('# ', '')}</h1>;
      }
      
      // Lists
      if (line.startsWith('- ')) {
        return <li key={index} className="text-white/80 text-lg mb-2 mr-6">{line.replace('- ', '')}</li>;
      }
      
      // Bold
      if (line.includes('**')) {
        const parts = line.split('**');
        return (
          <p key={index} className="text-white/80 text-lg leading-relaxed mb-6">
            {parts.map((part, i) => i % 2 === 0 ? part : <strong key={i} className="text-[#f0e813] font-bold">{part}</strong>)}
          </p>
        );
      }
      
      // Links
      if (line.includes('[') && line.includes('](')) {
        const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
        const parts = [];
        let lastIndex = 0;
        let match;
        
        while ((match = linkRegex.exec(line)) !== null) {
          if (match.index > lastIndex) {
            parts.push(line.substring(lastIndex, match.index));
          }
          parts.push(
            <a 
              key={match.index}
              href={match[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f0e813] hover:text-[#8a850b] underline decoration-2 underline-offset-4 transition-colors inline-flex items-center gap-1"
            >
              {match[1]}
              <ExternalLink className="w-4 h-4 inline" />
            </a>
          );
          lastIndex = match.index + match[0].length;
        }
        
        if (lastIndex < line.length) {
          parts.push(line.substring(lastIndex));
        }
        
        return <p key={index} className="text-white/80 text-lg leading-relaxed mb-6">{parts}</p>;
      }
      
      // Code blocks
      if (line.startsWith('```')) {
        return null; // Skip code fence markers
      }
      
      // Empty lines
      if (line.trim() === '') {
        return <div key={index} className="h-4"></div>;
      }
      
      // Regular paragraphs
      return <p key={index} className="text-white/80 text-lg leading-relaxed mb-6">{line}</p>;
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
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/blog')}
                className="flex items-center gap-2 text-white/80 hover:text-[#f0e813] transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
                <span className="hidden md:inline">رجوع للمدونة</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Article Hero */}
      <article className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Category Badge */}
            <div className="mb-6">
              <span className="bg-[#8a850b] text-white px-4 py-2 rounded-full text-sm font-bold">
                {post.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-white/60 mb-8 pb-8 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{post.readTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                <span>بواسطة {post.author}</span>
              </div>
              <button
                onClick={handleShare}
                className="mr-auto flex items-center gap-2 text-[#f0e813] hover:text-[#8a850b] transition-colors"
              >
                <Share2 className="w-5 h-5" />
                <span>مشاركة</span>
              </button>
            </div>

            {/* Featured Image */}
            <div className="relative rounded-3xl overflow-hidden mb-12">
              <img 
                src={post.image}
                alt={post.title}
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="prose prose-invert prose-lg max-w-none">
              <ul className="space-y-3 mb-6 mr-6">
                {renderContent(post.content)}
              </ul>
            </div>

            {/* Hoska Dev CTA */}
            <div className="mt-16 bg-gradient-to-br from-[#8a850b] to-[#6a650b] rounded-3xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    هل أعجبك المقال؟
                  </h3>
                  <p className="text-white/80 mb-4">
                    تابع المزيد من المقالات والتحديثات التقنية من Hoska Dev
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://hoskadev.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform"
                    >
                      زر موقعنا
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <a
                      href="https://linkedin.com/company/hoskadev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white/10 border-2 border-white text-white px-6 py-3 rounded-xl font-bold hover:bg-white/20 transition-all"
                    >
                      تابعنا على LinkedIn
                    </a>
                  </div>
                </div>
                <div className="w-32 h-32 bg-white/10 rounded-2xl flex items-center justify-center">
                  <span className="text-6xl">🚀</span>
                </div>
              </div>
            </div>

            {/* Related Posts */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-white mb-6">مقالات ذات صلة</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {blogPosts
                  .filter(p => p.id !== post.id)
                  .slice(0, 2)
                  .map((relatedPost) => (
                    <Link
                      key={relatedPost.id}
                      to={`/blog/${relatedPost.slug}`}
                      className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#8a850b]/50 transition-all"
                    >
                      <span className="text-[#8a850b] text-sm font-bold">{relatedPost.category}</span>
                      <h4 className="text-xl font-bold text-white mt-2 mb-2 group-hover:text-[#f0e813] transition-colors">
                        {relatedPost.title}
                      </h4>
                      <p className="text-white/60 text-sm line-clamp-2 mb-3">
                        {relatedPost.excerpt}
                      </p>
                      <div className="flex items-center gap-2 text-white/50 text-sm">
                        <Clock className="w-4 h-4" />
                        <span>{relatedPost.readTime}</span>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </motion.div>
        </div>
      </article>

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
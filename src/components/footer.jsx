// مصفوفة الروابط السريعة التي تنقل المستخدم لأقسام الصفحة عبر الـ ID
const quickLinks = [
  { text: "Home", href: "#home" },
  { text: "AI Types", href: "#types" },
  { text: "Benefits", href: "#benefits" },
  { text: "Contact", href: "#contact" },
];

// مصفوفة المصادر والروابط الخارجية المفيدة
const resources = [
  { text: "Documentation", href: "#" },
  { text: "API Reference", href: "#" },
  { text: "AI Blog", href: "#" },
  { text: "Community", href: "#" },
];

function Footer() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Subscribed successfully!");
  };

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* شبكة توزيع أقسام الفوتر (Footer Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* 1. معلومات الشركة والشبكات الاجتماعية */}
          <div className="space-y-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 text-2xl font-bold tracking-tight">
              AI Revolution
            </span>
            <p className="text-sm text-slate-400 leading-relaxed">
              Empowering individuals and industries with next-generation artificial intelligence resources and solutions.
            </p>
            {/* أيقونات التواصل الاجتماعي */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="p-2 bg-slate-900 hover:bg-blue-600 rounded-lg text-slate-400 hover:text-white transition-colors duration-200">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
              </a>
              <a href="#" className="p-2 bg-slate-900 hover:bg-blue-400 rounded-lg text-slate-400 hover:text-white transition-colors duration-200">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
              <a href="https://github.com/your-username" target="_blank" rel="noreferrer" className="p-2 bg-slate-900 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors duration-200">
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.061.069-.061 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.024A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.293 2.747-1.024 2.747-1.024.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
</a>
<a href="https://linkedin.com/in/your-username" target="_blank" rel="noreferrer" className="p-2 bg-slate-900 hover:bg-blue-600 rounded-lg text-slate-400 hover:text-white transition-colors duration-200">
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
</a>
            </div>
          </div>

          {/* 2. الروابط السريعة */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="hover:text-blue-400 transition-colors duration-200 flex items-center">
                    <span className="mr-2 text-blue-500">→</span>
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. المصادر */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Resources</h3>
            <ul className="space-y-2.5 text-sm">
              {resources.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="hover:text-blue-400 transition-colors duration-200 flex items-center">
                    <span className="mr-2 text-indigo-500">●</span>
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. القائمة البريدية (Newsletter) */}
          <div className="space-y-3">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Stay Updated</h3>
            <p className="text-sm text-slate-400">
              Subscribe to our newsletter for the latest AI insights and trends.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input 
                type="email" 
                required
                placeholder="Your Email" 
                className="w-full px-4 py-2 text-sm bg-slate-900 border border-slate-800 rounded-xl focus:outline-none focus:border-blue-500 text-white transition-all"
              />
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2 rounded-xl transition-colors">
                Subscribe
              </button>
            </form>
            <p className="text-xs text-slate-500 italic pt-1">We respect your privacy. Unsubscribe anytime.</p>
          </div>

        </div>

        {/* الشريط السفلي للحملوق وخصوصية الاستخدام (Bottom Bar) */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} AI Revolution. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Services</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Cookie Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
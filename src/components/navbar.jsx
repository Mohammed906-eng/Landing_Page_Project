import { useState } from 'react';

// مصفوفة الروابط التي تنقلك للأقسام عبر الـ ID
const links = [
  { name: "Home", href: "#home" },
  { name: "AI Types", href: "#types" },
  { name: "Benefits", href: "#benefits" },
  { name: "Contact", href: "#contact" },
];



function Navbar() {
  // الـ State المسؤول عن فتح وإغلاق قائمة الموبايل
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* الـ Container الرئيسي لتوسيط المحتوى ومنحه هوامش جانبية */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        
        {/* اللوجو (Logo) */}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 text-2xl font-bold tracking-tight cursor-pointer">
          AI Revolution
        </span>

        {/* روابط الشاشات الكبيرة (Desktop Links) */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-gray-600 hover:text-blue-600 font-medium transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          {/* زر الاتصال أو البدء */}
          <a 
            href="#contact" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 shadow-md shadow-blue-500/20"
          >
            Get Started
          </a>
        </div>

        {/* زر قائمة الموبايل (Hamburger Menu Button) */}
        <button 
          onClick={() => setMobileMenuOpen((prev) => !prev)} 
          className="md:hidden p-2 rounded-md text-gray-500 hover:text-blue-600 hover:bg-gray-100 focus:outline-none transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? (
            // أيقونة الإغلاق (X) تظهر عندما تكون القائمة مفتوحة
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // أيقونة البرغر (Menu) تظهر عندما تكون القائمة مغلقة
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </div>

      {/* قائمة الموبايل الهابطة (Mobile Dropdown Menu) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md shadow-lg border-t border-gray-100 px-4 py-3 space-y-2 absolute w-full left-0 transition-all duration-300">
          {links.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setMobileMenuOpen(false)} // تغلق القائمة تلقائياً بعد الضغط على الرابط
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-base font-medium transition-colors shadow-sm"
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
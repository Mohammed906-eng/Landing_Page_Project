// مصفوفة تحتوي على روابط صور جاهزة للمستخدمين (Avatars) لتجربتها فوراً
const avatarImages = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80",

];

// رابط لصورة الـ Hero الرئيسية الخاصة بالذكاء الاصطناعي
const heroImage = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80";

function HeroSection() {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <section
        id="home"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 md:pt-40 md:pb-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* القسم الأيسر: النصوص والأزرار (Left Content) */}
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-gray-900">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Artificial Intelligence
              </span>
              <br />
              for a Smarter Future
            </h1>
            
            <p className="text-lg text-gray-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Discover how next-generation AI solutions can transform your business, automate complex tasks, and unlock unprecedented growth.
            </p>
            
            {/* الأزرار الروابط */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
              <a 
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/20 text-center" 
                href="#types"
              >
                Explore AI Solutions
              </a>
              <a 
                className="bg-white hover:bg-gray-50 text-gray-700 font-semibold px-6 py-3 rounded-xl border border-gray-200 transition-all duration-200 text-center" 
                href="#benefits"
              >
                Learn More
              </a>
            </div>
            
            {/* قسم الـ Avatars (المستخدمين المشتركين) */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <div>div className="flex -space-x-3"
                {avatarImages.map((imgUrl, index) => (
                  <img
                    key={index}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
                    src={imgUrl}
                    alt={`User Avatar ${index + 1}`}
                  />
                ))}
              </div>
              <p className="text-sm font-medium text-gray-600">
                Trusted by{" "}
                <span className="text-blue-600 font-bold">
                  10,000+ People
                </span>{" "}
                worldwide
              </p>
            </div>
          </div>

          {/* القسم الأيمن: الصورة مع تأثيرات الخلفية (Right Content) */}
          <div className="relative w-full h-80 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <img
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              src={heroImage}
              alt="AI Concept Hero"
            />
            {/* تأثيرات الإضاءة في الخلفية (Blur Effects) */}
            <div className="absolute w-40 h-40 rounded-full bg-blue-500/10 -bottom-10 -left-10 blur-2xl pointer-events-none"></div>
            <div className="absolute w-40 h-40 rounded-full bg-indigo-500/10 -top-10 -right-10 blur-2xl pointer-events-none"></div>
          </div>

        </div>
      </section>
    </div>
  );
}

export default HeroSection;
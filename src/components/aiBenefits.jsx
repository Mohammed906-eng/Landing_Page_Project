// مصفوفة الفوائد ممتلئة بالبيانات والأيقونات المناسبة لموقع ذكاء اصطناعي
const benefits = [
  {
    title: "Automation & Efficiency",
    description: "AI automates repetitive tasks, allowing teams to focus on high-value strategic work, while reducing operational costs and human errors.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    color: "primary",
  },
  {
    title: "Data-Driven Insights",
    description: "Processes massive amounts of complex business data instantly to uncover trends, predict customer behavior, and drive smarter choices.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h2.25A1.125 1.125 0 0 1 7.5 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125z" />
      </svg>
    ),
    color: "secondary",
  },
  {
    title: "24/7 Availability",
    description: "AI-powered assistants and sub-systems operate continuously without breaks, providing instant global support and system monitoring.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
      </svg>
    ),
    color: "accent",
  },
];

// كائن توزيع كلاسات الألوان على الأيقونات وخلفياتها
const colorClasses = {
  primary: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  secondary: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  accent: "bg-purple-500/10 text-purple-400 border-purple-500/20",
};

function AiBenefits() {
  return (
    <section id="benefits" className="py-20 bg-slate-900 rounded-3xl text-white my-12 overflow-hidden shadow-2xl border border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* العناوين (Header) */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-blue-400 font-semibold tracking-wider uppercase text-sm block mb-2">
            AI Benefits
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            How AI is{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              Transform Our World
            </span>
          </h2>
          <p className="text-lg text-slate-400">
            Discover the positive impact of AI across various sectors and modern industries.
          </p>
        </div>

        {/* شبكة الفوائد (Benefits Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, i) => (
            <div 
              key={i} 
              className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 hover:border-slate-600 transition-all duration-300 flex flex-col items-start hover:-translate-y-1"
            >
              {/* حاوية الأيقونة الديناميكية الملونة */}
              <div className={`p-3 rounded-xl border mb-5 ${colorClasses[benefit.color] || "bg-slate-700 text-white"}`}>
                {benefit.icon}
              </div>
              
              {/* النصوص بالبطاقة */}
              <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default AiBenefits;
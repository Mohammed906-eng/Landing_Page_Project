// مصفوفة البيانات ممتلئة بالكامل بالمعلومات والأيقونات والصور المناسبة
const aiTypes = [
  {
    title: "Narrow AI (ANI)",
    description: "Designed to perform specific tasks like facial recognition, voice assistants (Siri/Alexa), or driving a car. It operates under a constraints.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&auto=format&fit=crop&q=60",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-blue-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25" />
      </svg>
    ),
    tags: [
      { text: "Predictive", color: "primary" },
      { text: "Task-Specific", color: "secondary" }
    ]
  },
  {
    title: "General AI (AGI)",
    description: "The future milestone where machines possess the ability to understand, learn, and apply knowledge adaptively, matching human intellect.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-indigo-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a3 3 0 1 1 0-6 3 3 0 0 1 0 6ZM21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
    tags: [
      { text: "Adaptive", color: "secondary" },
      { text: "Human-Level", color: "accent" }
    ]
  },
  {
    title: "Generative AI",
    description: "Advanced systems capable of creating new and original content, ranging from text and code to realistic images and music synthesis.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&auto=format&fit=crop&q=60",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-purple-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 21l8.954-8.955M21 12c0 1.208-.424 2.317-1.134 3.185M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 5.25V12m0 0h5.25" />
      </svg>
    ),
    tags: [
      { text: "Creative", color: "primary" },
      { text: "Deep Learning", color: "accent" }
    ]
  }
];

// كائن الألوان الديناميكية الذي قمت بإنشائه تم ملؤه بكلاسات تيلويند حقيقية
const tagColors = {
  primary: "bg-blue-50 text-blue-700 border-blue-200",
  secondary: "bg-indigo-50 text-indigo-700 border-indigo-200",
  accent: "bg-purple-50 text-purple-700 border-purple-200"
};

function AiTypes() {
  return (
    <section id="types" className="bg-gray-50/50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* العناوين الرئيسية للقسم */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm block mb-2">
            AI Technologies
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-4">
            Different Types of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Artificial Intelligence
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Explore the diverse landscape of AI technologies that are actively shaping our future.
          </p>
        </div>

        {/* شبكة الكروت (Cards Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aiTypes.map((type) => (
            <article 
              key={type.title} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col group"
            >
              {/* صورة الكرت */}
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={type.image} 
                  alt={type.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* محتوى الكرت السفلي */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-x-3 mb-4">
                    <div className="p-2.5 bg-gray-50 rounded-xl group-hover:bg-blue-50 transition-colors duration-300">
                      {type.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">{type.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{type.description}</p>
                </div>

                {/* الوسوم (Tags) والألوان الديناميكية */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {type.tags.map((tag) => (
                    <span 
                      key={tag.text} 
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${tagColors[tag.color] || "bg-gray-50 text-gray-600"}`}
                    >
                      {tag.text}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default AiTypes;
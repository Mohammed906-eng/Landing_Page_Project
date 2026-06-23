// import React from 'react'
//في جيت هاب ريبوستيورز رح نلاقي البجيكت 
//طبعا هاي محتويات كل بطاقة بلاقيها ب المستودع تبعو عشان اخدو منو 
const aiTypes = [
  {
    title:"",
    description:"",
    image:"",
icon : (

),
tags : [
  {text:"Predictive" , color:"primary"},
  {text:"Adaptive" , color:"secondary"}
]
  },
   {
    title:"",
    description:"",
    image:"",
icon : (

),
tags : [
  {text:"Predictive" , color:"primary"},
  {text:"Adaptive" , color:"secondary"}
]
  },
   {
    title:"",
    description:"",
    image:"",
icon : (

),
tags : [
  {text:"Predictive" , color:"primary"},
  {text:"Adaptive" , color:"secondary"}
]
  },
 
];
 const tagColores = {

  };
function AiTypes() {
  return (
    <section id="types"
    className="app-container py-16"
    >
<div className="text-center mb-12">
  <span className="section-subheader">AI Technilogies</span>
  <h2 className="section-header">
    Different Types of {" "} {/* هي عبارة عن مسافة  */}
 <span className="gradient-text">Artificial Intelligence</span>
  </h2>
  <p className="section-description">
    Explore the diverce landscape of AI technologies that are shaping our future.
  </p>
</div>
<div className="gird grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
{aiTypes.map((type) => (
<article key={type.title} className="ai-type-card">
  <img src="{type.image}" alt="{type.title}" className="ai-type-card-image"/>
  <div className="p-6">
    <div className="flex items-center mb-3">
      <div className="ai-type-card-icon">
        {type.icon}
      </div>
      <h3 className="text-xl font-bold">{type.title}</h3>
    </div>
    <p className="mt-2 text-gray-600">{type.description}</p>
    <div className="mt-4 flex items-center gap-x-2">
      {types.tags.map((tag) => (
        <span key={tag.text} className={'ai-type-card-tag ${tagColores[tag.color]}'}>
          {tag.text}
        </span>
      ))}
    </div>
  </div>
</article>
))}
</div>
    </section>
  )
}

export default AiTypes

// import React from 'react'
//نفس القصة ابجيكت رح نجيبو من الريبو سوتيري بتاعو
const benefits = [
  {
    title:"",
    description:"",
    icon:(

    ),
    color:"primary",
  },
  {
    title:"",
    description:"",
    icon:(

    ),
    color:"",
  },
  {
    title:"",
    description:"",
    icon:(

    ),
    color:"pimary",
  },
]

const colorClasses = {
primary : "" ,
secondary : "" ,
accent : "" ,
};

function AiBenefits() {
  return (
    <section id="benefits"
    className="app-container py-16 bg-gradient-to-br from-dark to-gray-900 rounded-3xl text-white">
      <div className="text-center mb-12">
        <span className="section-subheader">AI Benefits</span>
        <h2 className="section-header">
          How AI is {" "}
          <span className="gradient-text">
            Transforming Our World
          </span>
          </h2>
          <p className="section-description text-gray-300">
            Discover the Positive Imbact of AI across version sectors and industries.
          </p> 
      </div>
      
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
{benefits.map((benefit , i) =>(
<div key={i} className="benefit-card">
  <div className={'benefit-card-icon ${colorClasses[benefit , color]}'}>
    {benefit.icon}
    <h3 className="text-xl font-bold text-white">{benefit.title}</h3>
    <p className="mt-2 text-gray-300">{benefit.description}</p>
  </div>
</div>
))}
</div>

    </section>
  )
}

export default AiBenefits

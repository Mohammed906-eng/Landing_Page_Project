// import React from 'react'
const contactDetails = [
  {
title : "",
text : "",
icon:(

),
  },
   {
title : "",
text : "",
icon:(

),
  },
   {
title : "",
text : "",
icon:(

),
  },
];
function Contact() {
  return (
   <section id="contact"
   className="app-container py-16">
<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
{/*contact info */}
<div>
<span className="section-subheader">Get in Touth</span>
<h2 className="section-header">
  Ready to <span className="gradient-text">Transform</span> Your Buisness With AI ?
</h2>
<p className="section-description">
  Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores deleniti atque libero. Distinctio ab cupiditate unde, dolorem adipisci voluptate tenetur nam molestiae officiis ullam. Dolorem officiis iure fugit assumenda quae!
</p>
<div className="mt-8 space-y-4">
{contactDetails.map((detail , i) =>(
<div key={i} className="contact-info-group">
<div className="form-icon">{detail.icon}</div>
<div>
<h3 className="contact-title">{detail.title}</h3>
<p className="contact-text">{detail.text}</p>
</div>
</div>
))}
</div>
</div>
{/*contact form */}
<div className="bg-white rounded-xl shadow-lg p-6 lg:p-8">
<form >
  <div className="space-y-6">
    <div>
      <label className="form-input-lable">Full Name</label>
      <input type="text" className="form-input" />
    </div>
     <div>
      <label className="form-input-lable">Email</label>
      <input type="email" className="form-input" />
    </div>
     <div>
      <label className="form-input-lable">Subject</label>
      <input type="text" className="form-input" />
    </div>
     <div>
      <label className="form-input-lable">Message</label>
      <textarea rows="4"  className="form-input" />
    </div>
    <button className="btn-primary w-full mt-6">Send Messege</button>
  </div>
</form>
</div>
</div>
   </section>
  )
}

export default Contact

//  import React from 'react'
const quickLinks = [
  {text : , href : ""},
   {text : , href : ""},
    {text : , href : ""},
     {text : , href : ""},
      {text : , href : ""},
];
const resourses = [
   {text : , href : ""},
   {text : , href : ""},
    {text : , href : ""},
     {text : , href : ""},
      {text : , href : ""},
];
function Footer() {
  return (
    <footer className="footer">
      <div className="app-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-12">
          {/*company Info*/}
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="graient-text text-2xl font bold">
                AI Revolution
              </span>
            </div>
            <p className="footer-description">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam, tempora? Doloremque accusantium esse ut quo dolore eius mollitia ipsum qui excepturi iste saepe, quibusdam vitae molestiae nulla tenetur dignissimos eligendi!</p>
        <div className="flex space-s-4 pt-2">
          <a href="" className="footer-social-link">
            <svg className="h-6 w-6">
              <svg/>
          </a>
          <a href="" className="footer-social-link">
            <svg className="h-6 w-6">
              <svg/>
          </a>
          <a href="" className="footer-social-link">
            <svg className="h-6 w-6">
              <svg/>
          </a>
          <a href="" className="footer-social-link">
            <svg className="h-6 w-6">
              <svg/>
          </a>
        </div>
          </div>
          {/*Quick links*/}
          <div>
<h3 className="footer-title">Explore</h3>
<ul className="footer-link-list">
  {quickLinks.map((Link , i) => (
<li key={i}>
  <a href={Link.href} className="footer-link">
    
  <svg className="size-4 mr-2"></svg>
  {Link.text}
  </a>
</li>
  ))}
</ul>
          </div>
          {/*resources*/}
              <div>
<h3 className="footer-title">Resources</h3>
<ul className="footer-link-list">
  {resourses.map((Link , i) => (
<li key={i}>
  <a href={Link.href} className="footer-link">
    
  <svg className="size-4 mr-2"></svg>
  {Link.text}
  </a>
</li>
  ))}
</ul>
          </div>
          {/*news letter*/}
          <div>
            <h3 className="footer-title">Stay Updated</h3>
          <p className="footer-newletter-desc">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur?
          </p>
          <form className="mt-4 flex flex-col sm:flex-row gap-2">
            <input type="email"  placeholder="Your Email" className="footer-newsletter-input"/>
            <button className="footer-newletter-btn">Subscribe</button>
          </form>
          <p className="footer-newsletter-privacy">we respect your privacy. Unsubscribe any time.</p>
          </div>
        </div>
        {/*bottom-bar*/}
        <div className="footer-bottom-bar">
          <p className="footer-bottom-text">
            &copy; 2025 AI Revolution , All Rights reserved.
          </p>
          <div className="footer-bottom-link-group">
            <a href="" className="footer-bottom-link">Term of Services</a>
            <a href="" className="footer-bottom-link">Privacy Policy</a>
            <a href="" className="footer-bottom-link">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer; // عشان نقدر نستعملها بمكان تاني بنعمللها من المكان التاني امبورت وهاد الاشي اخدنا بكورس الجافا سكريبت

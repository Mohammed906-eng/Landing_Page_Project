// import React from 'react'
import {useState} from 'react';
const links = [
  { name: "Home", href: "#home" },
  { name: "AI Types", href: "#types" },
  { name: "Benefits", href: "#benefits" },
  { name: "Contact", href: "#contact" },
];
function Navbar() {
const [mobileMenueOpen , setMobileMenueOpen] = useState(false);
  return (
   <nav className="bg-white/80 backdrop-blur-md shadow-sm fixed w-full z-50">
    <div className="app-container fle justify-between items-center h-16">
     {/* logo */}
      <span className="gradient-text text-2xl font-bold">AI Revolution</span>
    {/* desktop links */}
    <div className="hidden md:flex items-center space-x-8">
      {links.map((link) =>{
      <a key={link.name} className="nav-item" href="{link.href}">
        {link.name}
      </a>
      }
      )
      }
      <a href="#" className="nav-btn ">Get Started</a>
    </div>
    {/* mobile menu button */}
   <button 
   onClick={() => setMobileMenueOpen ((prev) => !prev)} 
  //  عندما يكون مفتوح ونضغط عالزر يقفل والعكس هاد معني السطر الي فوق 
   
   className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus-outline-none">
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
</svg> {/*قائمة البرغر  */}
   </button>
    </div>
    {/*mobileMenu*/} 
    {mobileMenueOpen && (
      <div className='md:hidden bg-white shadow-lg rounded-lg px-2 pt-2 pb-3 space-y-1'>
         {links.map((link) =>(
      <a key={link.name} className="mobile-nav-item" href="{link.href}">
        {link.name}
      </a>
         )
      
      )
      }
        <a href="#" className="mobile-nav-btn ">Get Started</a>
      </div>
    )}
   </nav>
  )

}

export default Navbar

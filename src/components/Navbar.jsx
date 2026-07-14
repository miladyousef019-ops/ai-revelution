import { useState } from 'react'
import '../App.css'



const links =[
  { name: "Home" , href: "#home"},
  { name: "Ai types" , href: "#types"},
  { name: "Benefits" , href: "#benefits"},
  { name: "Contact" , href: "#cntact"},
]

const Navbar = () => {
  const [mobileopen , setMobileopen] = useState(false)
  return (
    <nav className="bg-white/80 backdrob-blur-md fixed w-full z-50 shadow-sm">
      <div className="app-container flex justify-between items-center h-16">
        <span className="gradient-text text-2xl font-bold">Ai Revelotion</span>
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <a key={link.name} href={link.href} className="nav-item">{link.name}</a>
            ))}
            <a href="#" className="nav-btn">get started</a>
          </div>
          <button className='md:hidden p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 foucs:outline-none'
          onClick={() => setMobileopen((prev) => !prev)}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
      </div>
      {mobileopen && (
        <div className="md:hidden bg-white shadow-lg rounded-b-lg px-2 pt-2 pb-3 space-y-1 ">
           {links.map((link) => (
              <a key={link.name} href={link.href} className="mobile-nav-item">{link.name}</a>
            ))}
            <a href="#" className="mobile-nav-btn">get started</a>

        </div>
      )}
      
    </nav>
   
  )
}

export default Navbar

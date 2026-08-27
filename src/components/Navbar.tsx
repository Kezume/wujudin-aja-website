"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const getLinkClass = (path: string) => {
    const isActive = pathname === path;
    return `font-body-md text-body-md transition-colors ${isActive
        ? "text-primary font-bold border-b-2 border-primary pb-1"
        : "text-on-surface-variant hover:text-primary"
      }`;
  };

  const getMobileLinkClass = (path: string) => {
    const isActive = pathname === path;
    return `block py-2 text-lg transition-colors ${isActive
        ? "text-primary font-bold border-l-4 border-primary pl-4"
        : "text-on-surface-variant hover:text-primary pl-4"
      }`;
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-[1280px] rounded-[2rem] backdrop-blur-xl border border-glass-border bg-glass-bg dark:bg-glass-bg shadow-sm z-50 transition-all duration-300">
      <div className="flex justify-between items-center px-4 md:px-8 py-3 md:py-4">
        <Link href="/" className="flex items-center" onClick={() => setIsOpen(false)}>
          <img
            src="/Logo/logo-navbar-no-bg.png"
            alt="Wujudin Logo"
            className="h-10 md:h-16 w-auto object-contain drop-shadow-sm"
          />
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link className={getLinkClass("/")} href="/">
            Home
          </Link>
          <Link className={getLinkClass("/service")} href="/service">
            Services
          </Link>
          <Link className={getLinkClass("/portofolio")} href="/portofolio">
            Portfolio
          </Link>
          <Link className={getLinkClass("/process")} href="/process">
            Process
          </Link>
          <Link className={getLinkClass("/about")} href="/about">
            About
          </Link>
        </div>
        <div className="hidden md:block">
          <Link href="/contact" className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-body-md text-body-md font-bold hover:scale-105 transition-transform active:scale-95">
            Diskusikan Ide
          </Link>
        </div>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 space-y-1.5 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`block w-6 h-0.5 bg-on-surface transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-on-surface transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block w-6 h-0.5 bg-on-surface transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 border-t border-glass-border opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 py-4 space-y-2 flex flex-col">
          <Link className={getMobileLinkClass("/")} href="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link className={getMobileLinkClass("/service")} href="/service" onClick={() => setIsOpen(false)}>Services</Link>
          <Link className={getMobileLinkClass("/portofolio")} href="/portofolio" onClick={() => setIsOpen(false)}>Portfolio</Link>
          <Link className={getMobileLinkClass("/process")} href="/process" onClick={() => setIsOpen(false)}>Process</Link>
          <Link className={getMobileLinkClass("/about")} href="/about" onClick={() => setIsOpen(false)}>About</Link>
          <div className="pt-4">
            <Link href="/contact" onClick={() => setIsOpen(false)} className="block w-full text-center bg-primary text-on-primary px-6 py-3 rounded-full font-body-md text-body-md font-bold">
              Diskusikan Ide
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

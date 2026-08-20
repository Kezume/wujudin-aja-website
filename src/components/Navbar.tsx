"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const getLinkClass = (path: string) => {
    const isActive = pathname === path;
    return `font-body-md text-body-md transition-colors ${isActive
        ? "text-primary font-bold border-b-2 border-primary pb-1"
        : "text-on-surface-variant hover:text-primary"
      }`;
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-[1280px] rounded-full backdrop-blur-xl border border-glass-border bg-glass-bg dark:bg-glass-bg shadow-sm flex justify-between items-center px-8 py-4 z-50">
      <Link href="/" className="flex items-center">
        <img
          src="/Logo/Logo Wujudin dengan tagline inspiratif.png"
          alt="Wujudin Logo"
          className="h-14 md:h-16 w-auto object-contain drop-shadow-sm"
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
      <Link href="/contact" className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-body-md text-body-md font-bold hover:scale-105 transition-transform active:scale-95">
        Diskusikan Ide
      </Link>
    </nav>
  );
}

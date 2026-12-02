"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Search } from 'lucide-react';
import SearchModal from './SearchModal';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hotkey: Ctrl+K or Cmd+K to open search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { name: "Inicio", path: "/" },
    { name: "Herramientas", path: "/herramientas" },
    { name: "Guías", path: "/guias" },
    { name: "Artículos", path: "/articulos" },
    { name: "Nosotros", path: "/acerca" },
    { name: "Contacto", path: "/contacto" },
  ];

  const isActive = (path) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'top-0 px-0 py-0' : 'top-4 px-4 py-3'
    }`}>
      <nav className={`max-w-7xl mx-auto transition-all duration-500 ${
        scrolled ? 'bg-white/95 shadow-2xl shadow-slate-300/50 border-b border-slate-100 backdrop-blur-md' : 'bg-white/70 backdrop-blur-md rounded-[32px] border border-white/40 shadow-sm'
      }`}>
        <div className={`px-6 md:px-10 transition-all duration-500 ${scrolled ? 'py-1' : 'py-0'}`}>
          <div className={`flex justify-between items-center transition-all duration-500 ${scrolled ? 'h-14' : 'h-16'}`}>
            
            {/* Logo Part */}
            <Link href="/" className="flex items-center group transition-transform hover:scale-105">
              <div className="bg-slate-950 text-white w-10 h-10 flex items-center justify-center rounded-2xl font-black text-xl tracking-tighter shadow-lg shadow-slate-400/20 group-hover:rotate-6 transition-transform">
                AD
              </div>
              <span className="ml-3 font-black text-xl md:text-2xl tracking-tighter text-slate-900 font-outfit whitespace-nowrap">
                Aldia<span className="text-indigo-600">DeTodo</span>
              </span>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`text-xs font-black uppercase tracking-widest transition-all relative py-2 ${
                    isActive(link.path)
                      ? "text-indigo-600" 
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-full animate-in fade-in slide-in-from-bottom-1 duration-300"></span>
                  )}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-4 border-l border-slate-200 pl-8 ml-2">
               <button 
                 onClick={() => setIsSearchOpen(true)}
                 aria-label="Buscar" 
                 className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-slate-100/60 rounded-xl transition-all flex items-center justify-center cursor-pointer"
                 title="Buscar"
               >
                  <Search className="w-5 h-5" />
               </button>
               <Link href="/#newsletter" className="bg-slate-950 text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-md active:scale-95 inline-block">
                  Suscribir
               </Link>
            </div>

            {/* Mobile buttons */}
            <div className="flex items-center gap-1 md:hidden">
              <button
                onClick={() => setIsSearchOpen(true)}
                aria-label="Buscar"
                className="p-2.5 rounded-2xl bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all cursor-pointer"
              >
                <Search className="h-5 w-5" />
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
                className="p-2.5 rounded-2xl bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all outline-none cursor-pointer"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-3xl rounded-b-[32px] border-t border-slate-100 absolute top-full left-0 right-0 shadow-2xl overflow-hidden animate-in slide-in-from-top-4 duration-300">
            <div className="p-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-6 py-4 rounded-2xl text-sm font-black uppercase tracking-widest transition-all ${
                     isActive(link.path)
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 mt-4 border-t border-slate-100">
                 <Link 
                   href="/#newsletter"
                   onClick={() => setIsOpen(false)}
                   className="block text-center w-full bg-slate-950 text-white py-5 rounded-3xl font-black uppercase tracking-widest shadow-xl"
                 >
                    Suscribirse Gratis
                 </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Global Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
};

export default Navbar;
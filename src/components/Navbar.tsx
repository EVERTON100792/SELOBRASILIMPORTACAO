import React, { useState, useEffect } from "react";
import { Menu, X, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import SeloLogo from "./SeloLogo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Início", href: "#inicio" },
    { label: "Diferenciais", href: "#diferenciais" },
    { label: "Sobre", href: "#sobre" },
    { label: "Categorias", href: "#categorias" },
    { label: "Por que Selo", href: "#porque-selo" },
    { label: "Galeria", href: "#galeria" },
    { label: "Localização", href: "#localizacao" },
    { label: "FAQ", href: "#faq" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    // Pequeno atraso para permitir que a animação de fechamento do menu se inicie,
    // evitando que navegadores mobile cancelem o scroll suave devido à atualização de layout.
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        const offset = 80; // height of fixed navbar
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }, 100);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#151515]/80 backdrop-blur-xl py-3 shadow-lg border-b border-white/5"
          : "bg-transparent py-5"
      }`}
    >
      {isScrolled && (
        <div className="absolute inset-0 bg-gradient-to-r from-[#F36B21]/5 via-transparent to-[#F36B21]/5 pointer-events-none" />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo brand */}
          <a
            href="#inicio"
            onClick={(e) => handleScrollTo(e, "#inicio")}
            className="flex items-center gap-3 group"
          >
            <SeloLogo size={44} variant="colored" />
            <div className="flex flex-col">
              <span className="font-display font-black text-lg text-white leading-none tracking-tighter group-hover:text-[#F36B21] transition-colors duration-200">
                SELO BRASIL
              </span>
              <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest leading-none mt-1">
                Importação
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="relative font-display text-xs uppercase tracking-widest font-bold text-gray-300 hover:text-[#F36B21] transition-colors duration-200 py-2 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F36B21] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Right Button */}
          <div className="hidden lg:flex items-center">
            <a
              href="https://wa.me/5543999999999?text=Ol%C3%A1!%20Gostaria%20de%20atendimento%20da%20Selo%20Brasil%20Importa%C3%A7%C3%A3o."
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-[#F36B21] text-[#F36B21] px-6 py-2 rounded-full font-display font-black uppercase text-xs tracking-widest hover:bg-[#F36B21] hover:text-black transition-all duration-300"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2 rounded-md focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-[#151515] border-b border-white/5 shadow-2xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className="block px-3 py-3 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 border-t border-white/5 px-3">
                <a
                  href="https://wa.me/5543999999999?text=Ol%C3%A1!%20Gostaria%20de%20atendimento%20da%20Selo%20Brasil%20Importa%C3%A7%C3%A3o."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#F36B21] hover:bg-[#d55210] text-white px-4 py-3 rounded-xl font-sans text-base font-semibold transition-all duration-300"
                >
                  <PhoneCall size={18} />
                  Falar no WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

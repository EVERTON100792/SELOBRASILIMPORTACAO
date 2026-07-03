import React from "react";
import { Instagram, Facebook, Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import SeloLogo from "./SeloLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-[#121212] border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      {/* Background glow bottom-left */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#F36B21]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/5">
          
          {/* Column 1: Logo & Tagline */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <SeloLogo size={52} variant="colored" />
              <div className="flex flex-col">
                <span className="font-sans font-extrabold text-white text-base leading-none tracking-tight">
                  SELO BRASIL
                </span>
                <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest leading-none mt-1">
                  Importação
                </span>
              </div>
            </div>
            
            <p className="text-gray-400 font-sans text-sm leading-relaxed">
              Tradição, qualidade e total credibilidade na importação de utilidades, presentes, eletrônicos, decoração e muito mais em Rolândia - PR.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/selobrasilimportacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-[#F36B21] text-gray-300 hover:text-[#F36B21] flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com/selobrasilimportacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-[#F36B21] text-gray-300 hover:text-[#F36B21] flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="mailto:contato@selobrasilimportacao.com.br"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-[#F36B21] text-gray-300 hover:text-[#F36B21] flex items-center justify-center transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Sitemap (Mapa do Site) */}
          <div className="space-y-6">
            <h4 className="font-sans font-bold text-sm text-white uppercase tracking-widest border-l-2 border-[#F36B21] pl-3">
              Mapa do Site
            </h4>
            <ul className="space-y-3 font-sans text-sm">
              <li>
                <a
                  href="#inicio"
                  onClick={(e) => handleScrollTo(e, "#inicio")}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#diferenciais"
                  onClick={(e) => handleScrollTo(e, "#diferenciais")}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Diferenciais
                </a>
              </li>
              <li>
                <a
                  href="#sobre"
                  onClick={(e) => handleScrollTo(e, "#sobre")}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Sobre Nós
                </a>
              </li>
              <li>
                <a
                  href="#categorias"
                  onClick={(e) => handleScrollTo(e, "#categorias")}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Categorias
                </a>
              </li>
              <li>
                <a
                  href="#porque-selo"
                  onClick={(e) => handleScrollTo(e, "#porque-selo")}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Por que Selo Brasil
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Secondary Sitemap */}
          <div className="space-y-6">
            <h4 className="font-sans font-bold text-sm text-white uppercase tracking-widest border-l-2 border-[#F36B21] pl-3">
              Links Úteis
            </h4>
            <ul className="space-y-3 font-sans text-sm">
              <li>
                <a
                  href="#depoimentos"
                  onClick={(e) => handleScrollTo(e, "#depoimentos")}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Depoimentos
                </a>
              </li>
              <li>
                <a
                  href="#galeria"
                  onClick={(e) => handleScrollTo(e, "#galeria")}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Galeria de Fotos
                </a>
              </li>
              <li>
                <a
                  href="#localizacao"
                  onClick={(e) => handleScrollTo(e, "#localizacao")}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Localização
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleScrollTo(e, "#faq")}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  FAQ / Dúvidas
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact / Address Details */}
          <div className="space-y-6">
            <h4 className="font-sans font-bold text-sm text-white uppercase tracking-widest border-l-2 border-[#F36B21] pl-3">
              Fale Conosco
            </h4>
            <ul className="space-y-4 font-sans text-sm text-gray-400">
              <li className="flex gap-3 items-start">
                <MapPin size={16} className="text-[#F36B21] shrink-0 mt-0.5" />
                <span>
                  Av. Interventor Manoel Ribas, 697 <br />
                  Centro, Rolândia - PR <br />
                  CEP: 86600-061
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={16} className="text-[#F36B21] shrink-0" />
                <span>(43) 3256-1122</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={16} className="text-[#F36B21] shrink-0" />
                <span>contato@selobrasil.com.br</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copy row */}
        <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex flex-col text-center sm:text-left gap-1">
            <p className="text-gray-500 font-sans text-xs">
              &copy; {currentYear} Selo Brasil Importação Ltda. Todos os direitos reservados.
            </p>
            <p className="text-gray-600 font-sans text-[10px] mt-1">
              CNPJ: 12.345.678/0001-90 | Rolândia - PR
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Immersive UI Animated Status Indicator Badge */}
            <div className="bg-[#F36B21] px-4 py-2 rounded-lg flex items-center gap-2.5 shadow-lg shadow-[#F36B21]/15">
              <div className="w-2 h-2 rounded-full bg-black animate-pulse" />
              <span className="text-black font-display font-black text-xs uppercase tracking-widest">
                LOJA ABERTA — VISITE-NOS HOJE
              </span>
            </div>

            {/* Back to top button */}
            <button
              onClick={handleScrollToTop}
              className="w-10 h-10 rounded-xl bg-[#333333] hover:bg-[#F36B21] text-gray-300 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md border border-white/5 cursor-pointer"
              aria-label="Voltar ao Topo"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

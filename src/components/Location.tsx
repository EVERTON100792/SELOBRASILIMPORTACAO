import React from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Clock, Compass, Navigation } from "lucide-react";

export default function Location() {
  const address = "Av. Interventor Manoel Ribas, 697 - Centro, Rolândia - PR, 86600-061";
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

  return (
    <section id="localizacao" className="py-24 bg-[#151515] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-[#F36B21]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
            Visite Nossa Loja
          </div>
          
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase">
            ONDE ESTAMOS LOCALIZADOS
          </h2>
          
          <p className="mt-4 text-gray-400 font-sans text-base sm:text-lg">
            Estamos localizados em uma área de fácil acesso no centro de Rolândia - PR. Venha nos visitar e confira o catálogo completo de perto!
          </p>
        </div>

        {/* Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Block: Info Card (5 cols on lg) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-8 flex flex-col justify-between"
          >
            <div className="space-y-8">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F36B21] font-extrabold">
                  Selo Brasil Importação
                </span>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-white mt-1">
                  Rolândia - Paraná
                </h3>
              </div>

              {/* Info Rows */}
              <div className="space-y-6">
                {/* Row 1: Address */}
                <div className="flex gap-4 items-start">
                  <div className="w-11 h-11 rounded-xl bg-[#F36B21]/10 flex items-center justify-center text-[#F36B21] shrink-0 border border-[#F36B21]/20">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-gray-400 uppercase tracking-wider">
                      Endereço
                    </h4>
                    <p className="text-white text-base font-sans mt-1 leading-relaxed">
                      Av. Interventor Manoel Ribas, 697 <br />
                      Centro, Rolândia - PR <br />
                      CEP: 86600-061
                    </p>
                  </div>
                </div>

                {/* Row 2: Clock */}
                <div className="flex gap-4 items-start">
                  <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-white shrink-0 border border-white/10">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-gray-400 uppercase tracking-wider">
                      Horário de Funcionamento
                    </h4>
                    <p className="text-white text-base font-sans mt-1 leading-relaxed">
                      Segunda a Sexta: 08:30 às 18:00 <br />
                      Sábado: 08:30 às 13:00 <br />
                      Domingo: Fechado
                    </p>
                  </div>
                </div>

                {/* Row 3: Contacts */}
                <div className="flex gap-4 items-start">
                  <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-white shrink-0 border border-white/10">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-gray-400 uppercase tracking-wider">
                      Contatos Rápidos
                    </h4>
                    <p className="text-white text-base font-sans mt-1 leading-relaxed">
                      Fixo: (43) 3256-1122 <br />
                      WhatsApp: (43) 99999-9999
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Como Chegar Action Button */}
            <div className="mt-8 pt-8 border-t border-white/5">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#F36B21] hover:bg-[#d55210] text-black py-4 rounded-xl font-display font-black text-base transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-[#F36B21]/15 group"
              >
                <Compass className="animate-spin-slow text-black group-hover:rotate-45 transition-transform duration-500" size={20} />
                Como Chegar
                <Navigation size={16} className="text-black/80" />
              </a>
            </div>
          </motion.div>

          {/* Right Block: Interactive Map Frame (7 cols on lg) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 h-[450px] lg:h-auto rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative"
          >
            {/* Custom Interactive Google Maps Iframe */}
            {/* We will embed the location centered around "Av. Interventor Manoel Ribas, 697, Rolândia, Paraná" */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3659.8665977114227!2d-51.3712952!3d-23.3023158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94eb3840e69a039b%3A0xc3c54d7bdcb56ea8!2sAv.%20Interventor%20Manoel%20Ribas%2C%20697%20-%20Centro%2C%20Rol%C3%A2ndia%20-%20PR%2C%2086600-000!5e0!3m2!1spt-BR!2sbr!4v1719946400000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)" }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Selo Brasil Importação Google Map Location"
              className="absolute inset-0 w-full h-full"
            />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Diferenciais from "./components/Diferenciais";
import About from "./components/About";
import Categories from "./components/Categories";
import WhyChooseUs from "./components/WhyChooseUs";
import Numbers from "./components/Numbers";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Location from "./components/Location";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  // Schema.org Structured Data
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "WholesaleStore",
    "name": "Selo Brasil Importação",
    "alternateName": "Selo Brasil Atacado e Varejo",
    "description": "Atacado e varejo de produtos importados com confiança e credibilidade em Rolândia - PR. Utilidades, decoração, presentes, eletrônicos e mais.",
    "url": "https://selobrasilimportacao.com.br",
    "telephone": "+55-43-3256-1122",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Av. Interventor Manoel Ribas, 697",
      "addressLocality": "Rolândia",
      "addressRegion": "PR",
      "postalCode": "86600-061",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -23.3023158,
      "longitude": -51.3712952
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:30",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:30",
        "closes": "13:00"
      }
    ],
    "sameAs": [
      "https://instagram.com/selobrasilimportacao",
      "https://facebook.com/selobrasilimportacao"
    ]
  };

  return (
    <div className="min-h-screen bg-[#151515] overflow-x-hidden text-white font-sans selection:bg-[#F36B21]">
      {/* Schema.org Injection for SEO rank optimization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* Hero Banner Section */}
        <Hero />

        {/* Brand Key Differentials */}
        <Diferenciais />

        {/* About Company Showcase */}
        <About />

        {/* Product Categories Grid */}
        <Categories />

        {/* Pillars / Timeline of Trust */}
        <WhyChooseUs />

        {/* Real-time Tickers & Stats */}
        <Numbers />

        {/* Real Customer Testimonials */}
        <Testimonials />

        {/* Gallery Showroom Lightbox */}
        <Gallery />

        {/* Google Maps Store Location */}
        <Location />

        {/* Support FAQ accordion */}
        <FAQ />

        {/* Lead Generation CTA */}
        <CTA />
      </main>

      {/* Footer Details */}
      <Footer />
    </div>
  );
}

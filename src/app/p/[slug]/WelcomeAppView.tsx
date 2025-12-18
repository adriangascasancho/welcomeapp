"use client";

import { useState, useEffect } from "react";
import { marked } from "marked";
import type { WelcomeAppProperty } from "@/lib/supabase";

const LANGS: Record<string, { label: string; flag: string }> = {
  ES: { label: "Español", flag: "🇪🇸" },
  EN: { label: "English", flag: "🇬🇧" },
  PT: { label: "Português", flag: "🇵🇹" },
  FR: { label: "Français", flag: "🇫🇷" },
  DE: { label: "Deutsch", flag: "🇩🇪" },
  IT: { label: "Italiano", flag: "🇮🇹" },
  NL: { label: "Nederlands", flag: "🇳🇱" },
};

const SECTIONS = [
  { key: "welcome", label: { ES: "Bienvenido", EN: "Welcome" }, icon: "🤝", field: "info -Welcome-", img: "Imagen portada Welcome APP" },
  { key: "checkin", label: { ES: "Llegada", EN: "Arrival" }, icon: "🗝️", field: "info -Check in name-", img: "Imagen check in" },
  { key: "property", label: { ES: "La propiedad", EN: "The property" }, icon: "🏠", field: "info Property -", img: "Imagenes propiedad" },
  { key: "checkout", label: { ES: "Antes de irte", EN: "Before you leave" }, icon: "🧳", field: "info before go-", img: "Imagen check out" },
  { key: "wifi", label: { ES: "WiFi", EN: "WiFi" }, icon: "📶", field: "info Wifi -", img: "Imagen wifi" },
  { key: "rules", label: { ES: "Normas", EN: "House Rules" }, icon: "🛟", field: "info Reglas -", img: "Imagen normas" },
  { key: "area", label: { ES: "La zona", EN: "The area" }, icon: "🗺️", field: "info actividades -", img: "Imagen location" },
  { key: "restaurants", label: { ES: "Restaurantes", EN: "Restaurants" }, icon: "🍽️", field: "info restaurantes -" },
  { key: "shops", label: { ES: "Tiendas", EN: "Shops" }, icon: "🛍️", field: "info tiendas -" },
  { key: "spa", label: { ES: "Spa", EN: "Spa" }, icon: "🧖", field: "info spa -" },
  { key: "transport", label: { ES: "Transporte", EN: "Transport" }, icon: "🚖", field: "info transporte -", img: "Imagen transporte" },
  { key: "parking", label: { ES: "Parking", EN: "Parking" }, icon: "🅿️", field: "info parking -", img: "Imagen parking" },
  { key: "contact", label: { ES: "Contacto", EN: "Contact" }, icon: "☎️", field: "info Contactos -", img: "Imagen contacto" },
  { key: "emergency", label: { ES: "Emergencias", EN: "Emergency" }, icon: "🏥", field: "info hospitales -", img: "Imagen emergencias" },
  { key: "kids", label: { ES: "Niños", EN: "Kids" }, icon: "👶", field: "info niños -", img: "Imagen niños" },
];

export default function WelcomeAppView({ property }: { property: WelcomeAppProperty }) {
  const [lang, setLang] = useState("ES");
  const [modal, setModal] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("welcomeapp-lang");
    if (saved && LANGS[saved]) {
      setLang(saved);
    } else {
      const navLang = navigator.language.slice(0, 2).toUpperCase();
      if (LANGS[navLang]) setLang(navLang);
    }
  }, []);

  const changeLang = (newLang: string) => {
    setLang(newLang);
    localStorage.setItem("welcomeapp-lang", newLang);
  };

  const getContent = (section: typeof SECTIONS[0]) => {
    const fieldName = `${section.field}${lang}`;
    const content = property[fieldName] as string;
    if (!content) return null;
    return content;
  };

  const renderMarkdown = (content: string) => {
    return { __html: marked.parse(content) as string };
  };

  const visibleSections = SECTIONS.filter((s) => getContent(s));

  const getLabel = (section: typeof SECTIONS[0]) => {
    return section.label[lang as keyof typeof section.label] || section.label.ES;
  };

  const getImage = (section: typeof SECTIONS[0]) => {
    if (!section.img) return property["Imagen portada Welcome APP"];
    return property[section.img as keyof typeof property] as string || property["Imagen portada Welcome APP"];
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      {/* Header */}
      <header className="bg-[#1a1a1a] border-b border-[#333] px-6 py-5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center gap-5">
          <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 border border-[#d4af37] flex items-center justify-center overflow-hidden flex-shrink-0">
            {property.company_logo ? (
              <img src={property.company_logo} alt="" className="w-full h-full object-cover" />
            ) : (
              <span className="text-xl">🏡</span>
            )}
          </div>
          <h1 className="text-[#d4af37] font-bold text-xl flex-1" style={{ fontFamily: 'var(--font-playfair)' }}>
            {property["Nombre de la Propiedad"]}
          </h1>
          <span className="text-white/50 text-sm hidden md:block">
            {property["Dirección"]}
          </span>
          {/* Lang selector */}
          <div className="flex gap-2 ml-4 pl-4 border-l border-[#333]">
            {Object.entries(LANGS).map(([code, { flag }]) => (
              <button
                key={code}
                onClick={() => changeLang(code)}
                className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg transition ${
                  lang === code
                    ? "bg-[#d4af37] scale-105"
                    : "bg-white/5 border border-[#333] hover:border-[#d4af37]"
                }`}
              >
                {flag}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Cards Grid */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleSections.map((section) => (
            <article
              key={section.key}
              onClick={() => setModal(section.key)}
              className="relative h-60 rounded-2xl overflow-hidden cursor-pointer group"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform group-hover:scale-105"
                style={{ backgroundImage: `url('${getImage(section) || "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800"}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20 group-hover:from-black/85" />
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-black/70 backdrop-blur px-3 py-2 rounded-full text-xs text-white font-bold uppercase">
                <span>{section.icon}</span>
                <span>{getLabel(section)}</span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 z-10">
                <h3 className="text-white font-bold text-xl">{getLabel(section)}</h3>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setModal(null)}
        >
          <article
            className="bg-[#1a1a1a] border border-[#333] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="sticky top-0 bg-[#1a1a1a] border-b border-[#333] px-6 py-4 flex items-center gap-3 z-10">
              <span className="text-2xl">
                {SECTIONS.find((s) => s.key === modal)?.icon}
              </span>
              <h2 className="text-[#d4af37] font-bold text-xl flex-1" style={{ fontFamily: 'var(--font-playfair)' }}>
                {getLabel(SECTIONS.find((s) => s.key === modal)!)}
              </h2>
              <button
                onClick={() => setModal(null)}
                className="px-4 py-2 bg-white/10 border border-[#333] rounded-lg text-white hover:bg-[#d4af37]/20 hover:border-[#d4af37] transition"
              >
                {lang === "ES" ? "Cerrar" : "Close"}
              </button>
            </div>

            {/* Google Maps button for welcome */}
            {modal === "welcome" && property.GoogleMaps && (
              <div className="px-6 py-4 border-b border-[#333]">
                <a
                  href={property.GoogleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#d4af37] text-black px-5 py-3 rounded-lg font-bold hover:bg-[#b8941f] transition"
                >
                  🗺️ {lang === "ES" ? "Ver en Google Maps" : "View on Google Maps"}
                </a>
              </div>
            )}

            {/* Image */}
            {getImage(SECTIONS.find((s) => s.key === modal)!) && (
              <div className="aspect-video bg-black">
                <img
                  src={getImage(SECTIONS.find((s) => s.key === modal)!) || ""}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Content */}
            <div
              className="p-6 text-white prose prose-invert max-w-none
                prose-headings:text-[#d4af37] prose-headings:mt-0
                prose-a:text-[#d4af37] prose-strong:text-white
                prose-ul:my-4 prose-li:my-1"
              dangerouslySetInnerHTML={renderMarkdown(
                getContent(SECTIONS.find((s) => s.key === modal)!) || ""
              )}
            />
          </article>
        </div>
      )}

      {/* Footer */}
      <footer className="text-center py-8 text-gray-400 text-sm">
        Powered by WelcomeApp
      </footer>
    </div>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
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
  { key: "welcome", label: { ES: "Bienvenido", EN: "Welcome" }, icon: "👋", field: "info -Welcome-", img: "Imagen portada Welcome APP" },
  { key: "checkin", label: { ES: "Llegada", EN: "Arrival" }, icon: "🔑", field: "info -Check in name-", img: "Imagen check in" },
  { key: "property", label: { ES: "La propiedad", EN: "The property" }, icon: "🏠", field: "info Property -", img: "Imagenes propiedad" },
  { key: "checkout", label: { ES: "Antes de irte", EN: "Before you leave" }, icon: "🧳", field: "info before go-", img: "Imagen check out" },
  { key: "wifi", label: { ES: "WiFi", EN: "WiFi" }, icon: "📶", field: "info Wifi -", img: "Imagen wifi" },
  { key: "rules", label: { ES: "Normas", EN: "House Rules" }, icon: "📋", field: "info Reglas -", img: "Imagen normas" },
  { key: "area", label: { ES: "La zona", EN: "The area" }, icon: "🗺️", field: "info actividades -", img: "Imagen location" },
  { key: "restaurants", label: { ES: "Restaurantes", EN: "Restaurants" }, icon: "🍽️", field: "info restaurantes -" },
  { key: "shops", label: { ES: "Tiendas", EN: "Shops" }, icon: "🛍️", field: "info tiendas -" },
  { key: "spa", label: { ES: "Spa", EN: "Spa" }, icon: "🧖", field: "info spa -" },
  { key: "transport", label: { ES: "Transporte", EN: "Transport" }, icon: "🚕", field: "info transporte -", img: "Imagen transporte" },
  { key: "parking", label: { ES: "Parking", EN: "Parking" }, icon: "🅿️", field: "info parking -", img: "Imagen parking" },
  { key: "contact", label: { ES: "Contacto", EN: "Contact" }, icon: "📞", field: "info Contactos -", img: "Imagen contacto" },
  { key: "emergency", label: { ES: "Emergencias", EN: "Emergency" }, icon: "🏥", field: "info hospitales -", img: "Imagen emergencias" },
  { key: "kids", label: { ES: "Niños", EN: "Kids" }, icon: "👶", field: "info niños -", img: "Imagen niños" },
];

export default function WelcomeAppView({ property }: { property: WelcomeAppProperty }) {
  const [lang, setLang] = useState("ES");
  const [activeSection, setActiveSection] = useState("welcome");
  const [showLangMenu, setShowLangMenu] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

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
    setShowLangMenu(false);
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

  const scrollToSection = (key: string) => {
    setActiveSection(key);
    const element = sectionRefs.current[key];
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Update active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      for (const section of visibleSections) {
        const element = sectionRefs.current[section.key];
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.key);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [visibleSections]);

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Floating Header */}
      <header className="fixed top-4 left-4 right-4 z-50">
        <div className="max-w-6xl mx-auto bg-white/80 backdrop-blur-xl border border-[var(--border)] rounded-2xl px-5 py-3 shadow-lg shadow-black/5">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <div className="w-10 h-10 rounded-xl bg-[var(--brand)]/10 border border-[var(--brand)]/20 flex items-center justify-center overflow-hidden flex-shrink-0">
              {property.company_logo ? (
                <img src={property.company_logo} alt="" className="w-full h-full object-cover" />
              ) : (
                <span className="text-lg">🏡</span>
              )}
            </div>

            {/* Title */}
            <div className="flex-1 min-w-0">
              <h1 className="font-bold text-[var(--ink)] truncate">
                {property["Nombre de la Propiedad"]}
              </h1>
              <p className="text-xs text-[var(--muted)] truncate hidden sm:block">
                {property["Dirección"]}
              </p>
            </div>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--bg)] border border-[var(--border)] hover:border-[var(--brand)] transition text-sm font-medium"
              >
                <span className="text-base">{LANGS[lang].flag}</span>
                <span className="hidden sm:inline text-[var(--muted)]">{lang}</span>
                <svg className="w-4 h-4 text-[var(--muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showLangMenu && (
                <>
                  <div className="fixed inset-0" onClick={() => setShowLangMenu(false)} />
                  <div className="absolute right-0 top-full mt-2 bg-white border border-[var(--border)] rounded-xl shadow-xl py-2 min-w-[160px] z-50">
                    {Object.entries(LANGS).map(([code, { label, flag }]) => (
                      <button
                        key={code}
                        onClick={() => changeLang(code)}
                        className={`w-full px-4 py-2 text-left flex items-center gap-3 hover:bg-[var(--bg)] transition ${
                          lang === code ? "text-[var(--brand)] font-medium" : "text-[var(--ink)]"
                        }`}
                      >
                        <span className="text-lg">{flag}</span>
                        <span className="text-sm">{label}</span>
                        {lang === code && (
                          <svg className="w-4 h-4 ml-auto text-[var(--brand)]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Chips */}
      <nav className="lg:hidden fixed top-24 left-0 right-0 z-40 px-4 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2 pb-2">
          {visibleSections.map((section) => (
            <button
              key={section.key}
              onClick={() => scrollToSection(section.key)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition whitespace-nowrap ${
                activeSection === section.key
                  ? "bg-[var(--brand)] text-white shadow-lg shadow-[var(--brand)]/25"
                  : "bg-white border border-[var(--border)] text-[var(--ink)] hover:border-[var(--brand)]"
              }`}
            >
              <span>{section.icon}</span>
              <span>{getLabel(section)}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Desktop Layout */}
      <div className="pt-28 lg:pt-24 px-4 max-w-6xl mx-auto flex gap-6">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-28">
            <nav className="bg-white border border-[var(--border)] rounded-2xl p-3 shadow-sm">
              {visibleSections.map((section) => (
                <button
                  key={section.key}
                  onClick={() => scrollToSection(section.key)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition ${
                    activeSection === section.key
                      ? "bg-[var(--brand)] text-white"
                      : "text-[var(--ink)] hover:bg-[var(--bg)]"
                  }`}
                >
                  <span className="text-lg">{section.icon}</span>
                  <span className="font-medium text-sm">{getLabel(section)}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 pb-12 pt-14 lg:pt-0">
          {visibleSections.map((section) => (
            <section
              key={section.key}
              ref={(el) => { sectionRefs.current[section.key] = el; }}
              className="mb-6"
            >
              <article className="bg-white border border-[var(--border)] rounded-2xl overflow-hidden shadow-sm">
                {/* Section Header */}
                <div className="flex items-center gap-3 px-6 py-4 border-b border-[var(--border)]">
                  <span className="w-10 h-10 bg-[var(--brand)]/10 rounded-xl flex items-center justify-center text-lg">
                    {section.icon}
                  </span>
                  <h2 className="text-lg font-bold text-[var(--ink)]">{getLabel(section)}</h2>
                </div>

                {/* Google Maps button for welcome */}
                {section.key === "welcome" && property.GoogleMaps && (
                  <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg)]/50">
                    <a
                      href={property.GoogleMaps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[var(--brand)] text-white px-5 py-3 rounded-xl font-semibold hover:bg-[var(--brand-dark)] transition shadow-lg shadow-[var(--brand)]/25"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {lang === "ES" ? "Ver en Google Maps" : "View on Google Maps"}
                    </a>
                  </div>
                )}

                {/* Section Image */}
                {getImage(section) && (
                  <div className="aspect-video bg-[var(--bg)]">
                    <img
                      src={getImage(section) || ""}
                      alt={getLabel(section)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Section Content */}
                <div
                  className="p-6 prose-welcome"
                  dangerouslySetInnerHTML={renderMarkdown(getContent(section) || "")}
                />
              </article>
            </section>
          ))}
        </main>
      </div>

      {/* Footer */}
      <footer className="text-center py-8 text-[var(--muted)] text-sm border-t border-[var(--border)] bg-white">
        Powered by <span className="font-semibold text-[var(--brand)]">WelcomeApp</span>
      </footer>

      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}

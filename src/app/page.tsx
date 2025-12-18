import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      {/* Header */}
      <header className="border-b border-[#333] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 border border-[#d4af37] flex items-center justify-center text-xl">
              🏡
            </div>
            <span className="font-bold text-xl text-[#d4af37]" style={{ fontFamily: 'var(--font-playfair)' }}>
              WelcomeApp
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-white/70 hover:text-white transition"
            >
              Iniciar sesión
            </Link>
            <Link
              href="/register"
              className="bg-[#d4af37] text-black px-4 py-2 rounded-lg font-semibold hover:bg-[#b8941f] transition"
            >
              Empezar gratis
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
            Crea <span className="text-[#d4af37]">Welcome Apps</span>
            <br />para tus propiedades
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto mb-8">
            Guías de bienvenida profesionales para tus huéspedes.
            Información de check-in, WiFi, normas, zona y más.
            En 7 idiomas.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-[#d4af37] text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#b8941f] transition"
          >
            Crear mi primera Welcome App
            <span>→</span>
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {[
            { icon: "🌍", title: "7 idiomas", desc: "ES, EN, PT, FR, DE, IT, NL automáticos" },
            { icon: "📱", title: "Responsive", desc: "Perfecto en móvil, tablet y desktop" },
            { icon: "🎨", title: "Personalizable", desc: "Tu logo, colores e imágenes" },
            { icon: "🔗", title: "URL única", desc: "welcomeapp.com/p/tu-propiedad" },
            { icon: "📝", title: "Fácil edición", desc: "Dashboard intuitivo para actualizar" },
            { icon: "🏠", title: "Multi-propiedad", desc: "Gestiona todas tus propiedades" },
          ].map((f, i) => (
            <div
              key={i}
              className="bg-white/5 border border-[#333] rounded-2xl p-6 hover:border-[#d4af37]/50 transition"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-white/50">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Sections preview */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-10" style={{ fontFamily: 'var(--font-playfair)' }}>
            Todo lo que necesitan tus huéspedes
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "🤝 Bienvenida",
              "🗝️ Check-in",
              "🏠 Propiedad",
              "📶 WiFi",
              "🛟 Normas",
              "🗺️ Zona",
              "🍽️ Restaurantes",
              "🚖 Transporte",
              "🅿️ Parking",
              "☎️ Contacto",
              "🏥 Emergencias",
              "👶 Niños",
              "🧳 Check-out",
            ].map((section, i) => (
              <span
                key={i}
                className="bg-[#333] text-white px-4 py-2 rounded-full text-sm"
              >
                {section}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-[#d4af37]/20 to-[#d4af37]/5 border border-[#d4af37]/30 rounded-3xl p-12">
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
            ¿Listo para empezar?
          </h2>
          <p className="text-white/60 mb-8">
            Crea tu cuenta gratis y configura tu primera Welcome App en minutos.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-[#d4af37] text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#b8941f] transition"
          >
            Empezar ahora
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#333] px-6 py-8 mt-20">
        <div className="max-w-7xl mx-auto text-center text-white/40">
          <p>© 2024 WelcomeApp. Crea guías de bienvenida profesionales.</p>
        </div>
      </footer>
    </div>
  );
}

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Floating Header */}
      <header className="fixed top-4 left-4 right-4 z-50">
        <div className="max-w-6xl mx-auto bg-white/80 backdrop-blur-xl border border-[var(--border)] rounded-2xl px-5 py-3 shadow-lg shadow-black/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--brand)]/10 border border-[var(--brand)]/20 flex items-center justify-center text-lg">
                🏡
              </div>
              <span className="font-bold text-xl text-[var(--ink)]">
                WelcomeApp
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/login"
                className="text-[var(--muted)] hover:text-[var(--ink)] transition font-medium"
              >
                Iniciar sesión
              </Link>
              <Link
                href="/register"
                className="bg-[var(--brand)] text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-[var(--brand-dark)] transition shadow-lg shadow-[var(--brand)]/25"
              >
                Empezar gratis
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-[var(--brand)]/10 text-[var(--brand)] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span>✨</span>
            <span>La forma más fácil de dar la bienvenida</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--ink)] mb-6 leading-tight">
            Crea <span className="text-[var(--brand)]">Welcome Apps</span>
            <br />para tus propiedades
          </h1>
          <p className="text-lg text-[var(--muted)] max-w-2xl mx-auto mb-10">
            Guías de bienvenida profesionales para tus huéspedes.
            Información de check-in, WiFi, normas, zona y más.
            En 7 idiomas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 bg-[var(--brand)] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[var(--brand-dark)] transition shadow-lg shadow-[var(--brand)]/25"
            >
              Crear mi primera Welcome App
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 bg-white border border-[var(--border)] text-[var(--ink)] px-8 py-4 rounded-xl font-bold text-lg hover:border-[var(--brand)] transition"
            >
              Ya tengo cuenta
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-5 mb-20">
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
              className="bg-white border border-[var(--border)] rounded-2xl p-6 hover:border-[var(--brand)] hover:shadow-lg hover:shadow-[var(--brand)]/5 transition"
            >
              <div className="w-12 h-12 bg-[var(--brand)]/10 rounded-xl flex items-center justify-center text-2xl mb-4">
                {f.icon}
              </div>
              <h3 className="text-[var(--ink)] font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-[var(--muted)]">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Sections preview */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[var(--ink)] mb-4">
              Todo lo que necesitan tus huéspedes
            </h2>
            <p className="text-[var(--muted)]">15 secciones prediseñadas para cubrir toda la información</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "👋 Bienvenida",
              "🔑 Check-in",
              "🏠 Propiedad",
              "📶 WiFi",
              "📋 Normas",
              "🗺️ Zona",
              "🍽️ Restaurantes",
              "🛍️ Tiendas",
              "🧖 Spa",
              "🚕 Transporte",
              "🅿️ Parking",
              "📞 Contacto",
              "🏥 Emergencias",
              "👶 Niños",
              "🧳 Check-out",
            ].map((section, i) => (
              <span
                key={i}
                className="bg-white border border-[var(--border)] text-[var(--ink)] px-4 py-2 rounded-full text-sm font-medium hover:border-[var(--brand)] hover:text-[var(--brand)] transition cursor-default"
              >
                {section}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-white border border-[var(--border)] rounded-3xl p-12 shadow-lg">
          <div className="w-16 h-16 bg-[var(--brand)]/10 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-6">
            🚀
          </div>
          <h2 className="text-3xl font-bold text-[var(--ink)] mb-4">
            ¿Listo para empezar?
          </h2>
          <p className="text-[var(--muted)] mb-8 max-w-md mx-auto">
            Crea tu cuenta gratis y configura tu primera Welcome App en minutos.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-[var(--brand)] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[var(--brand-dark)] transition shadow-lg shadow-[var(--brand)]/25"
          >
            Empezar ahora
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] bg-white px-6 py-8">
        <div className="max-w-6xl mx-auto text-center text-[var(--muted)]">
          <p>© 2024 WelcomeApp. Crea guías de bienvenida profesionales.</p>
        </div>
      </footer>
    </div>
  );
}

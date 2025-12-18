"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";
import type { WelcomeAppProperty } from "@/lib/supabase";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [properties, setProperties] = useState<WelcomeAppProperty[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }
      setUser(user);

      // Cargar propiedades del usuario
      const { data } = await supabase
        .from("welcomeapp")
        .select("*")
        .eq("Cliente email", user.email);

      setProperties(data || []);
      setLoading(false);
    };

    getUser();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center">
        <div className="text-white/50">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      {/* Header */}
      <header className="border-b border-[#333] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 border border-[#d4af37] flex items-center justify-center text-xl">
              🏡
            </div>
            <span className="font-bold text-xl text-[#d4af37]" style={{ fontFamily: 'var(--font-playfair)' }}>
              WelcomeApp
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-white/50 text-sm">{user?.email}</span>
            <button
              onClick={handleLogout}
              className="text-white/70 hover:text-white transition text-sm"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-playfair)' }}>
            Mis Propiedades
          </h1>
          <Link
            href="/dashboard/new"
            className="bg-[#d4af37] text-black px-4 py-2 rounded-lg font-semibold hover:bg-[#b8941f] transition flex items-center gap-2"
          >
            <span>+</span> Nueva propiedad
          </Link>
        </div>

        {properties.length === 0 ? (
          <div className="bg-[#222] border border-[#333] rounded-2xl p-12 text-center">
            <div className="text-6xl mb-4">🏠</div>
            <h2 className="text-xl font-bold text-white mb-2">
              No tienes propiedades aún
            </h2>
            <p className="text-white/50 mb-6">
              Crea tu primera Welcome App para empezar a dar la bienvenida a tus huéspedes.
            </p>
            <Link
              href="/dashboard/new"
              className="inline-flex items-center gap-2 bg-[#d4af37] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#b8941f] transition"
            >
              <span>+</span> Crear mi primera propiedad
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <Link
                key={property["Property Unit ID"]}
                href={`/dashboard/${property["Property Unit ID"]}`}
                className="bg-[#222] border border-[#333] rounded-2xl overflow-hidden hover:border-[#d4af37]/50 transition group"
              >
                {/* Image */}
                <div className="aspect-video bg-[#333] relative">
                  {property["Imagen portada Welcome APP"] ? (
                    <img
                      src={property["Imagen portada Welcome APP"]}
                      alt={property["Nombre de la Propiedad"] || ""}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">
                      🏠
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <span className="text-white font-semibold">Editar</span>
                  </div>
                </div>
                {/* Info */}
                <div className="p-4">
                  <h3 className="text-white font-bold text-lg mb-1">
                    {property["Nombre de la Propiedad"] || "Sin nombre"}
                  </h3>
                  <p className="text-white/50 text-sm truncate">
                    {property["Dirección"] || property["Ubicación"] || "Sin dirección"}
                  </p>
                  {property.slug && (
                    <p className="text-[#d4af37] text-xs mt-2">
                      /p/{property.slug}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

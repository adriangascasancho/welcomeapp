"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function NewPropertyPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [userEmail, setUserEmail] = useState("");

  const [form, setForm] = useState({
    name: "",
    address: "",
    slug: "",
  });

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }
      setUserEmail(user.email || "");
    };
    getUser();
  }, [router]);

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setForm({
      ...form,
      name,
      slug: generateSlug(name),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Generar un ID único
    const propertyId = Date.now();

    const { error } = await supabase.from("welcomeapp").insert({
      "Property Unit ID": propertyId,
      "Cliente email": userEmail,
      "Nombre de la Propiedad": form.name,
      "Dirección": form.address,
      slug: form.slug,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push(`/dashboard/${propertyId}`);
    }
  };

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
          <Link
            href="/dashboard"
            className="text-white/70 hover:text-white transition"
          >
            ← Volver
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-white mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>
          Nueva Propiedad
        </h1>

        <div className="bg-[#222] border border-[#333] rounded-2xl p-8">
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white/70 text-sm mb-2">
                Nombre de la propiedad *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={handleNameChange}
                className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded-lg focus:outline-none focus:border-[#d4af37]"
                placeholder="Ej: Casa Bella Vista"
                required
              />
            </div>

            <div>
              <label className="block text-white/70 text-sm mb-2">
                Dirección
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded-lg focus:outline-none focus:border-[#d4af37]"
                placeholder="Ej: Calle Principal 123, Madrid"
              />
            </div>

            <div>
              <label className="block text-white/70 text-sm mb-2">
                URL pública (slug)
              </label>
              <div className="flex items-center gap-2">
                <span className="text-white/50">/p/</span>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  className="flex-1 bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded-lg focus:outline-none focus:border-[#d4af37]"
                  placeholder="casa-bella-vista"
                />
              </div>
              <p className="text-white/40 text-xs mt-2">
                Esta será la URL de tu Welcome App: welcomeapp.com/p/{form.slug || "tu-propiedad"}
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#d4af37] text-black py-3 rounded-lg font-bold hover:bg-[#b8941f] transition disabled:opacity-50"
            >
              {loading ? "Creando..." : "Crear propiedad"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

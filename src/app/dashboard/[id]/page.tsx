"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { WelcomeAppProperty } from "@/lib/supabase";

const LANGS = ["ES", "EN", "PT", "FR", "DE", "IT", "NL"];

const SECTIONS = [
  { key: "welcome", label: "Bienvenida", icon: "🤝", field: "info -Welcome-" },
  { key: "checkin", label: "Check-in", icon: "🗝️", field: "info -Check in name-" },
  { key: "property", label: "Propiedad", icon: "🏠", field: "info Property -" },
  { key: "wifi", label: "WiFi", icon: "📶", field: "info Wifi -" },
  { key: "rules", label: "Normas", icon: "🛟", field: "info Reglas -" },
  { key: "area", label: "Zona", icon: "🗺️", field: "info actividades -" },
  { key: "restaurants", label: "Restaurantes", icon: "🍽️", field: "info restaurantes -" },
  { key: "shops", label: "Tiendas", icon: "🛍️", field: "info tiendas -" },
  { key: "spa", label: "Spa", icon: "🧖", field: "info spa -" },
  { key: "transport", label: "Transporte", icon: "🚖", field: "info transporte -" },
  { key: "parking", label: "Parking", icon: "🅿️", field: "info parking -" },
  { key: "contact", label: "Contacto", icon: "☎️", field: "info Contactos -" },
  { key: "emergency", label: "Emergencias", icon: "🏥", field: "info hospitales -" },
  { key: "kids", label: "Niños", icon: "👶", field: "info niños -" },
  { key: "checkout", label: "Check-out", icon: "🧳", field: "info before go-" },
];

export default function EditPropertyPage() {
  const router = useRouter();
  const params = useParams();
  const propertyId = params.id as string;

  const [property, setProperty] = useState<WelcomeAppProperty | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("general");
  const [activeLang, setActiveLang] = useState("ES");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadProperty = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }

      const { data, error } = await supabase
        .from("welcomeapp")
        .select("*")
        .eq("Property Unit ID", propertyId)
        .single();

      if (error || !data) {
        router.push("/dashboard");
        return;
      }

      setProperty(data);
      setLoading(false);
    };

    loadProperty();
  }, [propertyId, router]);

  const handleSave = async () => {
    if (!property) return;
    setSaving(true);
    setMessage("");

    const { error } = await supabase
      .from("welcomeapp")
      .update(property)
      .eq("Property Unit ID", propertyId);

    if (error) {
      setMessage("Error al guardar: " + error.message);
    } else {
      setMessage("¡Guardado correctamente!");
      setTimeout(() => setMessage(""), 3000);
    }
    setSaving(false);
  };

  const updateField = (field: string, value: string) => {
    if (!property) return;
    setProperty({ ...property, [field]: value });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center">
        <div className="text-white/50">Cargando...</div>
      </div>
    );
  }

  if (!property) return null;

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      {/* Header */}
      <header className="border-b border-[#333] px-6 py-4 sticky top-0 bg-[#1a1a1a] z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-white/50 hover:text-white">
              ← Volver
            </Link>
            <span className="text-white/30">|</span>
            <h1 className="text-white font-bold">
              {property["Nombre de la Propiedad"] || "Sin nombre"}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            {property.slug && (
              <Link
                href={`/p/${property.slug}`}
                target="_blank"
                className="text-[#d4af37] hover:underline text-sm"
              >
                Ver página pública →
              </Link>
            )}
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-[#d4af37] text-black px-4 py-2 rounded-lg font-semibold hover:bg-[#b8941f] transition disabled:opacity-50"
            >
              {saving ? "Guardando..." : "Guardar cambios"}
            </button>
          </div>
        </div>
        {message && (
          <div className={`max-w-7xl mx-auto mt-2 text-sm ${message.includes("Error") ? "text-red-400" : "text-green-400"}`}>
            {message}
          </div>
        )}
      </header>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-[#222] border border-[#333] rounded-xl p-2 sticky top-24">
              <button
                onClick={() => setActiveTab("general")}
                className={`w-full text-left px-4 py-3 rounded-lg transition ${
                  activeTab === "general"
                    ? "bg-[#d4af37]/20 text-[#d4af37]"
                    : "text-white/70 hover:bg-white/5"
                }`}
              >
                ⚙️ General
              </button>
              <button
                onClick={() => setActiveTab("images")}
                className={`w-full text-left px-4 py-3 rounded-lg transition ${
                  activeTab === "images"
                    ? "bg-[#d4af37]/20 text-[#d4af37]"
                    : "text-white/70 hover:bg-white/5"
                }`}
              >
                🖼️ Imágenes
              </button>
              <div className="border-t border-[#333] my-2"></div>
              {SECTIONS.map((section) => (
                <button
                  key={section.key}
                  onClick={() => setActiveTab(section.key)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition text-sm ${
                    activeTab === section.key
                      ? "bg-[#d4af37]/20 text-[#d4af37]"
                      : "text-white/70 hover:bg-white/5"
                  }`}
                >
                  {section.icon} {section.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeTab === "general" && (
              <div className="bg-[#222] border border-[#333] rounded-xl p-6">
                <h2 className="text-xl font-bold text-white mb-6">Información General</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Nombre</label>
                    <input
                      type="text"
                      value={property["Nombre de la Propiedad"] || ""}
                      onChange={(e) => updateField("Nombre de la Propiedad", e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Dirección</label>
                    <input
                      type="text"
                      value={property["Dirección"] || ""}
                      onChange={(e) => updateField("Dirección", e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Google Maps URL</label>
                    <input
                      type="url"
                      value={property["GoogleMaps"] || ""}
                      onChange={(e) => updateField("GoogleMaps", e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded-lg"
                      placeholder="https://maps.google.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Logo URL</label>
                    <input
                      type="url"
                      value={property["company_logo"] || ""}
                      onChange={(e) => updateField("company_logo", e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Slug (URL pública)</label>
                    <div className="flex items-center gap-2">
                      <span className="text-white/50">/p/</span>
                      <input
                        type="text"
                        value={property.slug || ""}
                        onChange={(e) => updateField("slug", e.target.value)}
                        className="flex-1 bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "images" && (
              <div className="bg-[#222] border border-[#333] rounded-xl p-6">
                <h2 className="text-xl font-bold text-white mb-6">Imágenes</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Imagen de portada</label>
                    <input
                      type="url"
                      value={property["Imagen portada Welcome APP"] || ""}
                      onChange={(e) => updateField("Imagen portada Welcome APP", e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded-lg"
                    />
                    {property["Imagen portada Welcome APP"] && (
                      <img
                        src={property["Imagen portada Welcome APP"]}
                        alt="Portada"
                        className="mt-2 h-32 object-cover rounded-lg"
                      />
                    )}
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Imagen check-in</label>
                    <input
                      type="url"
                      value={property["Imagen check in"] || ""}
                      onChange={(e) => updateField("Imagen check in", e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Imagen check-out</label>
                    <input
                      type="url"
                      value={property["Imagen check out"] || ""}
                      onChange={(e) => updateField("Imagen check out", e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Imagen WiFi</label>
                    <input
                      type="url"
                      value={property["Imagen wifi"] || ""}
                      onChange={(e) => updateField("Imagen wifi", e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded-lg"
                    />
                  </div>
                </div>
              </div>
            )}

            {SECTIONS.find((s) => s.key === activeTab) && (
              <div className="bg-[#222] border border-[#333] rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">
                    {SECTIONS.find((s) => s.key === activeTab)?.icon}{" "}
                    {SECTIONS.find((s) => s.key === activeTab)?.label}
                  </h2>
                  {/* Language selector */}
                  <div className="flex gap-2">
                    {LANGS.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setActiveLang(lang)}
                        className={`px-3 py-1 rounded-lg text-sm transition ${
                          activeLang === lang
                            ? "bg-[#d4af37] text-black font-bold"
                            : "bg-[#333] text-white/70 hover:bg-[#444]"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-white/70 text-sm mb-2">
                    Contenido ({activeLang}) - Usa Markdown
                  </label>
                  <textarea
                    value={
                      property[
                        `${SECTIONS.find((s) => s.key === activeTab)?.field}${activeLang}`
                      ] || ""
                    }
                    onChange={(e) =>
                      updateField(
                        `${SECTIONS.find((s) => s.key === activeTab)?.field}${activeLang}`,
                        e.target.value
                      )
                    }
                    rows={15}
                    className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded-lg font-mono text-sm"
                    placeholder="# Título&#10;&#10;Escribe el contenido aquí...&#10;&#10;- Lista item 1&#10;- Lista item 2"
                  />
                  <p className="text-white/40 text-xs mt-2">
                    Puedes usar Markdown: # Títulos, **negrita**, - listas, [enlaces](url)
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

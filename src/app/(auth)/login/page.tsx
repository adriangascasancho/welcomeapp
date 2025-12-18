"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-[var(--brand)]/10 border border-[var(--brand)]/20 flex items-center justify-center text-2xl">
            🏡
          </div>
          <span className="font-bold text-2xl text-[var(--ink)]">
            WelcomeApp
          </span>
        </Link>

        {/* Form */}
        <div className="bg-white border border-[var(--border)] rounded-2xl p-8 shadow-lg">
          <h1 className="text-2xl font-bold text-[var(--ink)] text-center mb-6">
            Iniciar sesión
          </h1>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[var(--ink)] font-medium text-sm mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)] px-4 py-3 rounded-xl focus:outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/20 transition"
                placeholder="tu@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-[var(--ink)] font-medium text-sm mb-2">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)] px-4 py-3 rounded-xl focus:outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/20 transition"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[var(--brand)] text-white py-3 rounded-xl font-bold hover:bg-[var(--brand-dark)] transition disabled:opacity-50 shadow-lg shadow-[var(--brand)]/25"
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </form>

          <p className="text-[var(--muted)] text-center mt-6">
            ¿No tienes cuenta?{" "}
            <Link href="/register" className="text-[var(--brand)] font-semibold hover:underline">
              Regístrate
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

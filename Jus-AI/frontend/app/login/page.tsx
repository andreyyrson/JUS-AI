"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createClientBrowser } from '@/lib/supabase-client';

export default function LoginPage() {
  const supabase = createClientBrowser();
  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (error) throw error;

      window.location.href = "/app";
    } catch (err: any) {
      setError(err.message || "Erro ao fazer login. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-black to-[#0a0a0a] opacity-100 pointer-events-none" />
      
      {/* Header */}
      <header className="w-full px-8 py-4 flex justify-between items-center border-b border-[#1a1a1a] relative z-10">
        <div className="text-[1.5rem] md:text-[1.75rem] font-bold text-white">JusFlow AI</div>
        <nav className="space-x-4">
          <Link href="/signup" passHref>
            <Button variant="ghost" className="text-white hover:bg-[#1a1a1a] transition-all duration-300">
              Criar Conta
            </Button>
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-8 md:p-16 relative z-10">
        <Card className="w-full max-w-[480px] bg-black border border-[#1a1a1a] rounded-2xl shadow-2xl p-8 md:p-10">
          <CardHeader className="p-0 mb-6">
            <CardTitle className="text-[2rem] font-bold text-white text-center mb-2">
              Login
            </CardTitle>
            <p className="text-[#a0a0a0] text-center text-sm mb-6">
              Entre com suas credenciais
            </p>
          </CardHeader>
          <CardContent className="space-y-6 p-0">
            {error && (
              <div className="bg-[#1a0a0a] border border-[#ef4444] text-[#fca5a5] px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div>
                <label htmlFor="email" className="text-[#d0d0d0] text-sm font-medium mb-2 block uppercase tracking-wide">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="joao@exemplo.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-[#0f0f0f] border-[#2a2a2a] text-white placeholder:text-[#505050] h-12 rounded-lg px-4 focus:border-white focus:shadow-[0_0_0_2px_rgba(255,255,255,0.1)] transition-all outline-none"
                  style={{ backgroundColor: '#0f0f0f', borderColor: '#2a2a2a', borderWidth: '1px', borderStyle: 'solid' }}
                />
              </div>
              <div>
                <label htmlFor="password" className="text-[#d0d0d0] text-sm font-medium mb-2 block uppercase tracking-wide">
                  Senha
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full bg-[#0f0f0f] border-[#2a2a2a] text-white placeholder:text-[#505050] h-12 rounded-lg px-4 focus:border-white focus:shadow-[0_0_0_2px_rgba(255,255,255,0.1)] transition-all outline-none"
                  style={{ backgroundColor: '#0f0f0f', borderColor: '#2a2a2a', borderWidth: '1px', borderStyle: 'solid' }}
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-white hover:bg-[#e0e0e0] text-black h-12 rounded-lg font-semibold text-base transition-all duration-200 hover:scale-[1.02]"
              >
                {loading ? "Entrando..." : "Entrar"}
              </Button>
            </form>

            <div className="text-center text-sm text-[#808080] mt-8">
              Não tem uma conta?{" "}
              <Link href="/signup" className="text-white hover:underline transition-all duration-200">
                Criar Conta
              </Link>
            </div>

            <div className="text-center pt-2">
              <Link href="/" className="text-sm text-[#505050] hover:text-[#808080] transition-all duration-200">
                ← Voltar para página inicial
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

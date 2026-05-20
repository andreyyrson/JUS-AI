"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.fullName || !formData.email) {
        setError("Por favor, preencha todos os campos.");
        return;
      }
      if (!formData.email.includes("@")) {
        setError("Por favor, insira um email válido.");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!formData.password || !formData.confirmPassword) {
        setError("Por favor, preencha todos os campos.");
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError("As senhas não coincidem.");
        return;
      }
      if (formData.password.length < 6) {
        setError("A senha deve ter pelo menos 6 caracteres.");
        return;
      }
      handleSignup();
    }
  };

  const handleBack = () => {
    setStep(step - 1);
    setError("");
  };

  const handleSignup = async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.fullName,
          },
        },
      });

      if (error) throw error;

      // Redirect to app or confirmation page
      window.location.href = "/app";
    } catch (err: any) {
      setError(err.message || "Erro ao criar conta. Tente novamente.");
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
          <Link href="/login" passHref>
            <Button variant="ghost" className="text-white hover:bg-[#1a1a1a] transition-all duration-300">
              Login
            </Button>
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-8 md:p-16 relative z-10">
        <Card className="w-full max-w-[480px] bg-black border border-[#1a1a1a] rounded-2xl shadow-2xl p-8 md:p-10">
          <CardHeader className="p-0 mb-6">
            <CardTitle className="text-[2rem] font-bold text-white text-center mb-2">
              Criar Conta
            </CardTitle>
            <p className="text-[#a0a0a0] text-center text-sm mb-6">
              Passo {step} de 2
            </p>
            {/* Progress Bar */}
            <div className="w-full bg-[#1a1a1a] rounded-full h-1">
              <div
                className="bg-white h-1 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                style={{ width: step === 1 ? "50%" : "100%" }}
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-6 p-0">
            {error && (
              <div className="bg-[#1a0a0a] border border-[#ef4444] text-[#fca5a5] px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div>
                  <label htmlFor="fullName" className="text-[#d0d0d0] text-sm font-medium mb-2 block uppercase tracking-wide">
                    Nome Completo
                  </label>
                  <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="João Silva"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="bg-[#0f0f0f] border-[#2a2a2a] text-white placeholder:text-[#505050] h-12 rounded-lg px-4 focus:border-white focus:shadow-[0_0_0_2px_rgba(255,255,255,0.1)] transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-[#d0d0d0] text-sm font-medium mb-2 block uppercase tracking-wide">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="joao@exemplo.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="bg-[#0f0f0f] border-[#2a2a2a] text-white placeholder:text-[#505050] h-12 rounded-lg px-4 focus:border-white focus:shadow-[0_0_0_2px_rgba(255,255,255,0.1)] transition-all"
                  />
                </div>
                <Button
                  onClick={handleNext}
                  className="w-full bg-white hover:bg-[#e0e0e0] text-black h-12 rounded-lg font-semibold text-base transition-all duration-200 hover:scale-[1.02]"
                >
                  Continuar
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div>
                  <label htmlFor="password" className="text-[#d0d0d0] text-sm font-medium mb-2 block uppercase tracking-wide">
                    Senha
                  </label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="bg-[#0f0f0f] border-[#2a2a2a] text-white placeholder:text-[#505050] h-12 rounded-lg px-4 focus:border-white focus:shadow-[0_0_0_2px_rgba(255,255,255,0.1)] transition-all"
                  />
                  <p className="text-xs text-[#808080] mt-2">
                    Mínimo de 6 caracteres
                  </p>
                </div>
                <div>
                  <label htmlFor="confirmPassword" className="text-[#d0d0d0] text-sm font-medium mb-2 block uppercase tracking-wide">
                    Confirmar Senha
                  </label>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="bg-[#0f0f0f] border-[#2a2a2a] text-white placeholder:text-[#505050] h-12 rounded-lg px-4 focus:border-white focus:shadow-[0_0_0_2px_rgba(255,255,255,0.1)] transition-all"
                  />
                </div>
                <div className="flex space-x-2">
                  <Button
                    onClick={handleBack}
                    variant="outline"
                    className="flex-1 bg-transparent border-[#2a2a2a] text-white hover:bg-[#1a1a1a] h-12 rounded-lg font-semibold text-base transition-all duration-200"
                  >
                    Voltar
                  </Button>
                  <Button
                    onClick={handleNext}
                    disabled={loading}
                    className="flex-1 bg-white hover:bg-[#e0e0e0] text-black h-12 rounded-lg font-semibold text-base transition-all duration-200 hover:scale-[1.02]"
                  >
                    {loading ? "Criando..." : "Criar Conta"}
                  </Button>
                </div>
              </div>
            )}

            <div className="text-center text-sm text-[#808080] mt-8">
              Já tem uma conta?{" "}
              <Link href="/login" className="text-white hover:underline transition-all duration-200">
                Faça login
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

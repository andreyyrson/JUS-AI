"use client";

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const router = useRouter();
  
  const handleSignupClick = () => {
    router.push('/signup');
  };
  
  const handleLoginClick = () => {
    router.push('/login');
  };
  return (
    <div className="min-h-screen bg-black flex flex-col relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-black to-[#0a0a0a] opacity-100 -z-10" />
      
      {/* Background grid */}
      <div className="absolute inset-0 opacity-30 -z-10" 
           style={{
             backgroundImage: `linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)`,
             backgroundSize: '4rem 4rem',
           }} />

      {/* Header com logo e botões */}
      <header className="absolute top-0 left-0 right-0 z-50 p-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8">
          <div className="text-[1.5rem] md:text-[1.75rem] font-bold text-white">JusFlow AI</div>
          <div className="flex gap-4">
            <Button 
              variant="ghost" 
              className="text-white hover:bg-[#1a1a1a] transition-all duration-300 cursor-pointer relative z-50"
              onClick={handleLoginClick}
            >
              Login
            </Button>
            <Button 
              className="bg-white hover:bg-[#e0e0e0] text-black transition-all duration-200 hover:scale-105 cursor-pointer relative z-50"
              onClick={handleSignupClick}
            >
              Criar Conta
            </Button>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="min-h-screen flex items-center justify-center px-8 md:px-16 relative z-20">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <Badge className="mb-8 bg-white text-black px-4 py-2 rounded-full text-xs font-semibold animate-in fade-in slide-in-from-bottom-4 duration-600">
            Plataforma Jurídica Inteligente
          </Badge>

          {/* Título Principal */}
          <h1 className="text-[2.5rem] md:text-[4.5rem] font-extrabold text-white mb-6 leading-tight animate-in fade-in slide-in-from-bottom-4 duration-600 delay-100">
            Análise Jurídica com
            <span className="block mt-2">Inteligência Artificial</span>
          </h1>

          {/* Subtítulo */}
          <p className="text-[1rem] md:text-[1.25rem] text-[#a0a0a0] mb-16 max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-600 delay-200">
            Automatize a análise de processos judiciais e a geração de peças jurídicas com nossa plataforma 
            avançada baseada em IA. Economize tempo e melhore a qualidade dos seus trabalhos.
          </p>

          {/* Cards de Recursos */}
          <div className="grid md:grid-cols-3 gap-6 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-600 delay-300">
            <Card className="bg-black border border-[#1a1a1a] rounded-2xl p-8 hover:border-white transition-all duration-300 shadow-2xl">
              <CardHeader className="p-0">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <CardTitle className="text-white text-lg font-semibold text-center mb-2">Análise Automática</CardTitle>
                <CardDescription className="text-[#808080] text-center leading-relaxed">
                  Extraia pedidos, riscos e pontos importantes automaticamente
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-black border border-[#1a1a1a] rounded-2xl p-8 hover:border-white transition-all duration-300 shadow-2xl">
              <CardHeader className="p-0">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <CardTitle className="text-white text-lg font-semibold text-center mb-2">Geração de Peças</CardTitle>
                <CardDescription className="text-[#808080] text-center leading-relaxed">
                  Crie contestações, réplicas e recursos em segundos
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-black border border-[#1a1a1a] rounded-2xl p-8 hover:border-white transition-all duration-300 shadow-2xl">
              <CardHeader className="p-0">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <CardTitle className="text-white text-lg font-semibold text-center mb-2">Segurança Total</CardTitle>
                <CardDescription className="text-[#808080] text-center leading-relaxed">
                  Seus dados são protegidos com criptografia de ponta a ponta
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Botão de Ação Principal */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-600 delay-400 relative z-50">
            <Button 
              size="lg" 
              className="bg-white hover:bg-[#e0e0e0] text-black text-[1rem] md:text-[1.125rem] px-8 py-6 md:px-12 md:py-8 rounded-xl font-semibold transition-all duration-200 hover:scale-105 cursor-pointer relative z-50"
              onClick={handleSignupClick}
            >
              Começar Gratuitamente
            </Button>
          </div>

          {/* Texto de Confiança */}
          <p className="text-[#505050] text-sm mt-12 animate-in fade-in slide-in-from-bottom-4 duration-600 delay-500">
            Utilizado por mais de 500 advogados e escritórios jurídicos
          </p>
        </div>
      </main>
    </div>
  );
}

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header com botões de Login e Criar Conta */}
      <header className="absolute top-0 left-0 right-0 z-10 p-6">
        <div className="max-w-7xl mx-auto flex justify-end items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-800">
              Login
            </Button>
          </Link>
          <Link href="/signup">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Criar Conta
            </Button>
          </Link>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <Badge className="mb-6 bg-blue-600/20 text-blue-300 border-blue-600/30 px-4 py-2">
            Plataforma Jurídica Inteligente
          </Badge>

          {/* Título Principal */}
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Análise Jurídica com
            <span className="text-blue-400 block mt-2">Inteligência Artificial</span>
          </h1>

          {/* Subtítulo */}
          <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Automatize a análise de processos judiciais e a geração de peças jurídicas com nossa plataforma 
            avançada baseada em IA. Economize tempo e melhore a qualidade dos seus trabalhos.
          </p>

          {/* Cards de Recursos */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-600/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <CardTitle className="text-white text-lg">Análise Automática</CardTitle>
                <CardDescription className="text-slate-400">
                  Extraia pedidos, riscos e pontos importantes automaticamente
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-600/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <CardTitle className="text-white text-lg">Geração de Peças</CardTitle>
                <CardDescription className="text-slate-400">
                  Crie contestações, réplicas e recursos em segundos
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-600/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <CardTitle className="text-white text-lg">Segurança Total</CardTitle>
                <CardDescription className="text-slate-400">
                  Seus dados são protegidos com criptografia de ponta a ponta
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Botão de Ação Principal */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/signup">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6"
              >
                Começar Gratuitamente
              </Button>
            </Link>
            <Link href="/demo">
              <Button 
                variant="outline" 
                size="lg"
                className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white text-lg px-8 py-6"
              >
                Ver Demonstração
              </Button>
            </Link>
          </div>

          {/* Texto de Confiança */}
          <p className="text-slate-500 text-sm mt-12">
            Utilizado por mais de 500 advogados e escritórios jurídicos
          </p>
        </div>
      </main>
    </div>
  );
}

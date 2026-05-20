'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Dropzone from '@/components/Dropzone';
import PriceCard from '@/components/PriceCard';
import { UploadResponse } from '@/lib/api';

export default function AppPage() {
  const router = useRouter();
  const [uploadResult, setUploadResult] = useState<UploadResponse | null>(null);

  const handleUploadSuccess = (response: UploadResponse) => {
    setUploadResult(response);
    
    if (response.file_id) {
      const targetUrl = `/analysis/${response.file_id}`;
      console.log('Redirecting to:', targetUrl);
      // Force redirect using window.location to avoid router issues
      window.location.href = targetUrl;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Análise de Documentos Jurídicos
            </h2>
            <p className="text-muted-foreground">
              Arraste seu PDF de processo para análise inteligente com IA
            </p>
          </div>
          
          <Dropzone onUploadSuccess={handleUploadSuccess} />
          
          <div className="mt-8">
            <PriceCard />
          </div>
        </div>
      </main>
    </div>
  );
}

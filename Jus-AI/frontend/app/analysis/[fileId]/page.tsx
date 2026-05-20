'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import {
  Group,
  Panel,
  Separator as ResizableSeparator
} from 'react-resizable-panels';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { api, AnalysisResponse, ChatMessage, GeneratePetitionResponse } from '@/lib/api';
import ReactMarkdown from 'react-markdown';
import { Copy } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function AnalysisPage() {
  const params = useParams();
  const fileId = params.fileId as string;
  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Olá! Sou sua IA jurídica assistente. Analisei o documento e estou pronto para responder suas perguntas sobre o processo.'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [petition, setPetition] = useState<string | null>(null);
  const [petitionTipo, setPetitionTipo] = useState<string>('');
  const [isPetitionLoading, setIsPetitionLoading] = useState(false);

  useEffect(() => {
    fetchAnalysis();
  }, [fileId]);

  const fetchAnalysis = async () => {
    try {
      const response = await api.analyzeDocument(fileId);
      setAnalysis(response);
    } catch (error) {
      console.error('Error fetching analysis:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isChatLoading) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue
    };
    
    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsChatLoading(true);
    
    // Add typing indicator
    const typingMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: 'Digitando...'
    };
    setMessages(prev => [...prev, typingMessage]);
    
    try {
      // Convert messages to ChatMessage format
      const chatMessages: ChatMessage[] = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));
      chatMessages.push({ role: 'user', content: userMessage.content });
      
      const response = await api.chatWithDocument(fileId, chatMessages);
      
      // Remove typing indicator and add real response
      setMessages(prev => [
        ...prev.filter(msg => msg.content !== 'Digitando...'),
        {
          id: (Date.now() + 2).toString(),
          role: 'assistant',
          content: response.response
        }
      ]);
    } catch (error) {
      console.error('Error sending chat message:', error);
      // Remove typing indicator and add error message
      setMessages(prev => [
        ...prev.filter(msg => msg.content !== 'Digitando...'),
        {
          id: (Date.now() + 2).toString(),
          role: 'assistant',
          content: 'Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente.'
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleGeneratePetition = async (tipoPeca: string) => {
    setIsPetitionLoading(true);
    setPetition(null);
    setPetitionTipo(tipoPeca);
    
    try {
      const response = await api.generatePetition(fileId, tipoPeca);
      setPetition(response.petition);
    } catch (error) {
      console.error('Error generating petition:', error);
      setPetition('Erro ao gerar petição. Tente novamente.');
    } finally {
      setIsPetitionLoading(false);
    }
  };

  const handleCopyPetition = () => {
    if (petition) {
      navigator.clipboard.writeText(petition);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Análise do Processo</h1>
          <p className="text-muted-foreground">ID do Arquivo: {fileId}</p>
        </div>

        <Group className="min-h-[calc(100vh-200px)]">
          {/* Left Panel - Structured Analysis */}
          <Panel defaultSize={50} minSize={30}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Análise Estruturada</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-4">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                    <Skeleton className="h-4 w-[300px]" />
                  </div>
                ) : (
                  <Tabs defaultValue="resumo" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="resumo">Resumo</TabsTrigger>
                      <TabsTrigger value="pedidos">Pedidos</TabsTrigger>
                      <TabsTrigger value="prazos">Prazos</TabsTrigger>
                      <TabsTrigger value="peticoes">🪄 Petições</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="resumo" className="mt-4">
                      <Card>
                        <CardContent className="pt-6">
                          {loading ? (
                            <div className="space-y-2">
                              <Skeleton className="h-4 w-full" />
                              <Skeleton className="h-4 w-[90%]" />
                              <Skeleton className="h-4 w-[95%]" />
                              <Skeleton className="h-4 w-[85%]" />
                            </div>
                          ) : (
                            <p className="text-sm text-muted-foreground">
                              {analysis?.analysis || 'Resumo do processo será exibido aqui após análise completa.'}
                            </p>
                          )}
                        </CardContent>
                      </Card>
                    </TabsContent>
                    
                    <TabsContent value="pedidos" className="mt-4">
                      <Card>
                        <CardContent className="pt-6">
                          {loading ? (
                            <div className="space-y-2">
                              <Skeleton className="h-8 w-full" />
                              <Skeleton className="h-8 w-full" />
                              <Skeleton className="h-8 w-full" />
                            </div>
                          ) : (
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Pedido</TableHead>
                                  <TableHead>Valor</TableHead>
                                  <TableHead>Risco</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                <TableRow>
                                  <TableCell>Indenização por danos morais</TableCell>
                                  <TableCell>R$ 50.000,00</TableCell>
                                  <TableCell>
                                    <Badge variant="destructive">Alto</Badge>
                                  </TableCell>
                                </TableRow>
                                <TableRow>
                                  <TableCell>Custas processuais</TableCell>
                                  <TableCell>R$ 5.000,00</TableCell>
                                  <TableCell>
                                    <Badge variant="secondary">Médio</Badge>
                                  </TableCell>
                                </TableRow>
                              </TableBody>
                            </Table>
                          )}
                        </CardContent>
                      </Card>
                    </TabsContent>
                    
                    <TabsContent value="prazos" className="mt-4">
                      <Card>
                        <CardContent className="pt-6">
                          {loading ? (
                            <div className="space-y-2">
                              <Skeleton className="h-12 w-full" />
                              <Skeleton className="h-12 w-full" />
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div>
                                  <p className="font-medium">Apresentação de Contestação</p>
                                  <p className="text-sm text-muted-foreground">Prazo legal</p>
                                </div>
                                <Badge variant="destructive">15 dias</Badge>
                              </div>
                              <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div>
                                  <p className="font-medium">Audiência de Conciliação</p>
                                  <p className="text-sm text-muted-foreground">Data agendada</p>
                                </div>
                                <Badge>25/06/2026</Badge>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </TabsContent>
                    
                    <TabsContent value="peticoes" className="mt-4">
                      <Card>
                        <CardContent className="pt-6">
                          {!petition && !isPetitionLoading && (
                            <div className="space-y-3">
                              <p className="text-sm text-muted-foreground mb-4">
                                Selecione o tipo de peça jurídica que deseja gerar:
                              </p>
                              <div className="grid grid-cols-1 gap-3">
                                <Button
                                  onClick={() => handleGeneratePetition('Contestação')}
                                  variant="outline"
                                  className="h-auto py-4"
                                >
                                  <div className="text-left">
                                    <div className="font-semibold">Contestação</div>
                                    <div className="text-xs text-muted-foreground">Defesa inicial contra a petição inicial</div>
                                  </div>
                                </Button>
                                <Button
                                  onClick={() => handleGeneratePetition('Réplica')}
                                  variant="outline"
                                  className="h-auto py-4"
                                >
                                  <div className="text-left">
                                    <div className="font-semibold">Réplica</div>
                                    <div className="text-xs text-muted-foreground">Resposta à contestação do réu</div>
                                  </div>
                                </Button>
                                <Button
                                  onClick={() => handleGeneratePetition('Recurso de Apelação')}
                                  variant="outline"
                                  className="h-auto py-4"
                                >
                                  <div className="text-left">
                                    <div className="font-semibold">Recurso de Apelação</div>
                                    <div className="text-xs text-muted-foreground">Recurso contra decisão de primeira instância</div>
                                  </div>
                                </Button>
                              </div>
                            </div>
                          )}
                          
                          {isPetitionLoading && (
                            <div className="space-y-4">
                              <Skeleton className="h-4 w-full" />
                              <Skeleton className="h-4 w-[90%]" />
                              <Skeleton className="h-4 w-[95%]" />
                              <Skeleton className="h-4 w-[85%]" />
                              <Skeleton className="h-4 w-[92%]" />
                              <p className="text-sm text-muted-foreground mt-4">
                                O Gemini 1.5 Pro está redigindo sua petição... Isso pode levar até 1 minuto devido à complexidade jurídica.
                              </p>
                            </div>
                          )}
                          
                          {petition && !isPetitionLoading && (
                            <div className="space-y-4">
                              <div className="flex items-center justify-between">
                                <h3 className="font-semibold">{petitionTipo}</h3>
                                <Button
                                  onClick={handleCopyPetition}
                                  size="sm"
                                  variant="outline"
                                >
                                  <Copy className="h-4 w-4 mr-2" />
                                  Copiar Petição
                                </Button>
                              </div>
                              <Separator />
                              <ScrollArea className="h-[400px] w-full rounded-md border p-4">
                                <div className="prose prose-sm dark:prose-invert max-w-none">
                                  <ReactMarkdown>
                                    {petition}
                                  </ReactMarkdown>
                                </div>
                              </ScrollArea>
                              <Button
                                onClick={() => setPetition(null)}
                                variant="ghost"
                                size="sm"
                              >
                                Gerar nova petição
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                )}
              </CardContent>
            </Card>
          </Panel>

          <ResizableSeparator />

          {/* Right Panel - Chat Interface */}
          <Panel defaultSize={50} minSize={30}>
            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle>Chat com IA Jurídica</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col min-h-0">
                <ScrollArea className="flex-1 pr-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex gap-3 ${
                          message.role === 'user' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        {message.role === 'assistant' && (
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-primary text-primary-foreground">
                              IA
                            </AvatarFallback>
                          </Avatar>
                        )}
                        <div
                          className={`rounded-lg px-4 py-2 max-w-[80%] ${
                            message.role === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted'
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                        </div>
                        {message.role === 'user' && (
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-emerald-500 text-white">
                              AD
                            </AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                
                <Separator className="my-4" />
                
                <div className="flex gap-2">
                  <Input
                    placeholder="Faça uma pergunta sobre o processo..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    disabled={isChatLoading}
                  />
                  <Button onClick={handleSendMessage} size="icon" disabled={isChatLoading}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Panel>
        </Group>
      </div>
    </div>
  );
}

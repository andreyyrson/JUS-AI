# 🎨 JusFlow AI - Especificações do Front-End (Next.js)

Este documento orienta a criação da interface do usuário do JusFlow AI, focando em usabilidade para advogados, carregamentos assíncronos fluidos e exibição de dados financeiros transparentes.

---

## 1. Fluxo de Telas & Componentes Mínimos

### Tela A: Dashboard / Upload Principal
Uma tela limpa, focada em produtividade, contendo:
* **Header:** Logo do JusFlow AI à esquerda; Exibição do Saldo do Usuário (ex: "Seu Saldo: R$ 50,00") à direita, com um botão flutuante de "Recarregar".
* **Área Dropzone:** Um componente central de arrastar e soltar arquivos. Aceita apenas `.pdf`.
* **Card Informativo de Preço:** Um texto discreto logo abaixo do dropzone explicando a precificação: "Transparência total: R$ 0,15 por página. Sem pegadinhas, pague apenas pelo que usar."

### Tela B: Tela de Análise e Painel do Processo (Split Screen)
Assim que o back-end processa o upload, o advogado é redirecionado para um painel dividido ao meio:
* **Lado Esquerdo (O Painel Estruturado):** Exibe o resultado do JSON gerado pelo Gemini em abas ou cards colapsáveis (Shadcn Accordion):
  * *Aba 1: Resumo dos Fatos* (Texto fluido).
  * *Aba 2: Partes & Pedidos* (Tabela listando quem processou quem, quais os pedidos e os valores).
  * *Aba 3: Prazos & Riscos* (Alertas visuais destacando datas críticas identificadas no processo).
* **Lado Direito (O Chat Dinâmico):** Uma barra de chat vertical (estilo ChatGPT) permitindo que o advogado faça perguntas adicionais sobre o PDF anexado usando o Gemini 1.5 Flash.

---

## 2. Mock de Integração de API (Contrato de Dados)
O front-end deve consumir diretamente o endpoint do FastAPI:
* `POST http://localhost:8000/api/upload` -> Envia o arquivo, recebe `{ file_id, page_count, price, filename }`.
* `POST http://localhost:8000/api/analyze/{file_id}` -> Dispara a análise profunda e recebe o JSON do `AnaliseProcessoResponse`.

---

## 3. Identidade Visual Sugerida
* **Estilo:** Dark mode elegante ou Light mode corporativo limpo (preferencialmente tons de Azul Marinho Deep `#0f172a`, Cinza Slate, e detalhes em Verde Esmeralda para indicar saldos/sucesso financeiro).

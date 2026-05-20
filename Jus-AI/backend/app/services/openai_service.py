from openai import OpenAI
from typing import Optional, Dict, Any
from app.config import settings


class OpenAIService:
    """Service for integration with OpenAI API (ChatGPT)."""
    
    def __init__(self):
        """Initialize OpenAI client with API key from settings."""
        self.client = OpenAI(api_key=settings.openai_api_key)
        self.model = "gpt-4o-mini"  # Modelo mais rápido e econômico
    
    async def analyze_document(
        self, 
        text: str,
        prompt: str = "Analise este documento jurídico e extraia os pedidos da parte contrária, riscos mapeados e pontos importantes."
    ) -> Dict[str, Any]:
        """
        Analyze document text using OpenAI.
        
        Args:
            text: Extracted text from PDF
            prompt: Custom prompt for analysis
            
        Returns:
            Dictionary with analysis results
        """
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "Você é um advogado especialista em análise de documentos jurídicos."},
                    {"role": "user", "content": f"{prompt}\n\nTexto do documento:\n{text}"}
                ],
                temperature=0.3,
                max_tokens=2000
            )
            
            result = response.choices[0].message.content
            
            return {
                "analysis": result,
                "file_id": "text_analysis"
            }
        except Exception as e:
            raise ValueError(f"Error analyzing document with OpenAI: {str(e)}")
    
    async def chat_with_document(
        self,
        text: str,
        history: list
    ) -> str:
        """
        Chat with document text using OpenAI.
        
        Args:
            text: Extracted text from PDF
            history: Conversation history as list of {role, content} dicts
            
        Returns:
            AI response text
        """
        try:
            # Build messages with document context
            messages = [
                {"role": "system", "content": "Você é um advogado especialista em análise de documentos jurídicos. Use o texto do documento fornecido como contexto para responder às perguntas."}
            ]
            
            # Add document as context
            messages.append({
                "role": "system", 
                "content": f"Texto do documento:\n{text[:10000]}"  # Limit context size
            })
            
            # Add conversation history
            for msg in history:
                messages.append({
                    "role": msg["role"],
                    "content": msg["parts"][0] if isinstance(msg["parts"], list) else msg["content"]
                })
            
            response = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                temperature=0.3,
                max_tokens=1500
            )
            
            return response.choices[0].message.content
        except Exception as e:
            raise ValueError(f"Error chatting with document: {str(e)}")
    
    async def generate_petition(
        self,
        text: str,
        tipo_peca: str
    ) -> str:
        """
        Generate a legal petition using OpenAI.
        
        Args:
            text: Extracted text from PDF
            tipo_peca: Type of legal petition (e.g., "Contestação", "Réplica", "Apelação")
            
        Returns:
            Generated petition text in markdown format
        """
        try:
            system_prompt = f"""Você é um Advogado Sênior especialista em Direito Processual Civil brasileiro. Sua tarefa é redigir uma minuta completa de {tipo_peca} baseando-se estritamente nos fatos, documentos e argumentos identificados no texto do processo abaixo. 
A peça deve seguir rigorosamente a estrutura formal do CPC: 1. Endereçamento (Deixe campos em branco [___] se a vara não estiver clara), 2. Qualificação das Partes, 3. Dos Fatos, 4. Dos Fundamentos Jurídicos (Desenvolva teses atreladas ao texto), 5. Dos Pedidos e Requerimentos. 
Utilize formatação Markdown limpa, títulos claros (##) e mantenha um tom extremamente técnico, formal e persuasivo."""
            
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": f"Texto do processo:\n{text}"}
                ],
                temperature=0.4,
                max_tokens=4000
            )
            
            return response.choices[0].message.content
        except Exception as e:
            raise ValueError(f"Error generating petition: {str(e)}")

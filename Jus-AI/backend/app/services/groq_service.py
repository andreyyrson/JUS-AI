from groq import Groq
from typing import Optional, Dict, Any
from app.config import settings
from app.services.embedding_service import EmbeddingService
from app.services.supabase_service import supabase_service


class GroqService:
    """Service for integration with Groq API (Llama 3)."""
    
    def __init__(self):
        """Initialize Groq client with API key from settings."""
        self.client = Groq(api_key=settings.groq_api_key)
        self.model = "llama-3.3-70b-versatile"  # Modelo mais potente do Llama 3
        self.embedding_service = EmbeddingService()
    
    async def retrieve_relevant_chunks(
        self,
        query: str,
        file_id: Optional[str] = None,
        match_count: int = 5
    ) -> str:
        """
        Retrieve relevant chunks using RAG (Retrieval-Augmented Generation).
        
        Args:
            query: User query or prompt
            file_id: Optional file ID to filter chunks
            match_count: Number of chunks to retrieve
            
        Returns:
            Concatenated relevant chunks as context string
        """
        try:
            # Generate embedding for query
            query_embedding = self.embedding_service.generate_embedding(query)
            
            # Search for relevant chunks using Supabase RPC function
            result = supabase_service.client.rpc(
                'match_document_chunks',
                {
                    'query_embedding': query_embedding,
                    'match_count': match_count,
                    'p_file_id': file_id
                }
            ).execute()
            
            if not result.data:
                return ""
            
            # Concatenate chunks as context
            context_parts = []
            for chunk in result.data:
                context_parts.append(f"[Chunk {chunk['chunk_index']}]:\n{chunk['content']}")
            
            return "\n\n---\n\n".join(context_parts)
        except Exception as e:
            print(f"Error retrieving chunks via RAG: {e}")
            return ""
    
    async def analyze_document(
        self, 
        text: str,
        prompt: str = "Analise este documento jurídico e extraia os pedidos da parte contrária, riscos mapeados e pontos importantes.",
        file_id: Optional[str] = None,
        use_rag: bool = True
    ) -> Dict[str, Any]:
        """
        Analyze document text using Groq with optional RAG.
        
        Args:
            text: Extracted text from PDF
            prompt: Custom prompt for analysis
            file_id: Optional file ID for RAG retrieval
            use_rag: Whether to use RAG for context
            
        Returns:
            Dictionary with analysis results
        """
        try:
            # Use RAG to retrieve relevant chunks if file_id provided
            context = ""
            if use_rag and file_id:
                context = await self.retrieve_relevant_chunks(prompt, file_id)
            
            # Build messages with context
            messages = [
                {"role": "system", "content": "Você é um advogado especialista em análise de documentos jurídicos."}
            ]
            
            # Add RAG context if available
            if context:
                messages.append({
                    "role": "system",
                    "content": f"Contexto relevante do documento (recuperado via RAG):\n{context}"
                })
            
            # Add document text (truncated if context is available)
            if context:
                truncated_text = text[:4000]  # Smaller truncation when using RAG
            else:
                truncated_text = text[:8000]
            
            messages.append({
                "role": "user",
                "content": f"{prompt}\n\nTexto do documento:\n{truncated_text}"
            })
            
            response = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                temperature=0.3,
                max_tokens=2000
            )
            
            result = response.choices[0].message.content
            
            return {
                "analysis": result,
                "file_id": "text_analysis"
            }
        except Exception as e:
            raise ValueError(f"Error analyzing document with Groq: {str(e)}")
    
    async def chat_with_document(
        self,
        text: str,
        history: list,
        file_id: Optional[str] = None,
        use_rag: bool = True
    ) -> str:
        """
        Chat with document text using Groq with optional RAG.
        
        Args:
            text: Extracted text from PDF
            history: Conversation history as list of {role, content} dicts
            file_id: Optional file ID for RAG retrieval
            use_rag: Whether to use RAG for context
            
        Returns:
            AI response text
        """
        try:
            # Get the last user message for RAG retrieval
            last_user_message = ""
            for msg in reversed(history):
                if msg["role"] == "user":
                    last_user_message = msg["parts"][0] if isinstance(msg["parts"], list) else msg["content"]
                    break
            
            # Use RAG to retrieve relevant chunks if file_id provided
            context = ""
            if use_rag and file_id and last_user_message:
                context = await self.retrieve_relevant_chunks(last_user_message, file_id)
            
            # Build messages with document context
            messages = [
                {"role": "system", "content": "Você é um advogado especialista em análise de documentos jurídicos. Use o texto do documento fornecido como contexto para responder às perguntas."}
            ]
            
            # Add RAG context if available
            if context:
                messages.append({
                    "role": "system",
                    "content": f"Contexto relevante do documento (recuperado via RAG):\n{context}"
                })
            
            # Add document as context (truncated to fit token limit)
            if context:
                truncated_text = text[:4000]  # Smaller truncation when using RAG
            else:
                truncated_text = text[:8000]
            
            messages.append({
                "role": "system", 
                "content": f"Texto do documento:\n{truncated_text}"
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
        Generate a legal petition using Groq.
        
        Args:
            text: Extracted text from PDF
            tipo_peca: Type of legal petition (e.g., "Contestação", "Réplica", "Apelação")
            
        Returns:
            Generated petition text in markdown format
        """
        try:
            # Truncate text to fit within Groq's token limit
            truncated_text = text[:8000]
            
            system_prompt = f"""Você é um Advogado Sênior especialista em Direito Processual Civil brasileiro. Sua tarefa é redigir uma minuta completa de {tipo_peca} baseando-se estritamente nos fatos, documentos e argumentos identificados no texto do processo abaixo. 
A peça deve seguir rigorosamente a estrutura formal do CPC: 1. Endereçamento (Deixe campos em branco [___] se a vara não estiver clara), 2. Qualificação das Partes, 3. Dos Fatos, 4. Dos Fundamentos Jurídicos (Desenvolva teses atreladas ao texto), 5. Dos Pedidos e Requerimentos. 
Utilize formatação Markdown limpa, títulos claros (##) e mantenha um tom extremamente técnico, formal e persuasivo."""
            
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": f"Texto do processo:\n{truncated_text}"}
                ],
                temperature=0.4,
                max_tokens=4000
            )
            
            return response.choices[0].message.content
        except Exception as e:
            raise ValueError(f"Error generating petition: {str(e)}")

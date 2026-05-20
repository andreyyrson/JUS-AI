import google.generativeai as genai
from typing import Optional, Dict, Any
from app.config import settings
import os


class GeminiService:
    """Service for integration with Google Generative AI (Gemini)."""
    
    def __init__(self):
        """Initialize Gemini client with API key from settings."""
        genai.configure(api_key=settings.gemini_api_key)
        self.model = genai.GenerativeModel('gemini-flash-latest')
        self.chat_model = genai.GenerativeModel('gemini-flash-latest')
    
    async def upload_file(self, file_path: str) -> str:
        """
        Upload a file to Gemini File API.
        
        Args:
            file_path: Path to the file to upload
            
        Returns:
            File ID from Gemini (without 'files/' prefix)
        """
        try:
            # Upload file to Gemini
            file = genai.upload_file(file_path)
            # Remove 'files/' prefix if present
            file_id = file.name
            if file_id.startswith('files/'):
                file_id = file_id.replace('files/', '')
            return file_id
        except Exception as e:
            raise ValueError(f"Error uploading file to Gemini: {str(e)}")
    
    async def analyze_document(
        self, 
        text: str,
        prompt: str = "Analise este documento jurídico e extraia os pedidos da parte contrária, riscos mapeados e pontos importantes."
    ) -> Dict[str, Any]:
        """
        Analyze document text using Gemini.
        
        Args:
            text: Extracted text from PDF
            prompt: Custom prompt for analysis
            
        Returns:
            Dictionary with analysis results
        """
        try:
            # Generate content with the text
            response = self.model.generate_content([prompt, text])
            
            # Parse the response
            result = response.text
            
            return {
                "analysis": result,
                "file_id": "text_analysis"
            }
        except Exception as e:
            raise ValueError(f"Error analyzing document with Gemini: {str(e)}")
    
    async def delete_file(self, file_id: str) -> bool:
        """
        Delete a file from Gemini File API.
        
        Args:
            file_id: Gemini file ID to delete (without 'files/' prefix)
            
        Returns:
            True if successful
        """
        try:
            # Add 'files/' prefix for Gemini API
            gemini_file_id = f"files/{file_id}"
            genai.delete_file(gemini_file_id)
            return True
        except Exception as e:
            print(f"Error deleting file from Gemini: {str(e)}")
            return False
    
    async def chat_with_document(
        self,
        text: str,
        history: list
    ) -> str:
        """
        Chat with document text using Gemini.
        
        Args:
            text: Extracted text from PDF
            history: Conversation history as list of {role, parts} dicts
            
        Returns:
            AI response text
        """
        try:
            # Start chat with the text
            chat = self.chat_model.start_chat(history=history)
            
            # Send the text as context and get response
            response = chat.send_message(text)
            
            return response.text
        except Exception as e:
            raise ValueError(f"Error chatting with document: {str(e)}")
    
    async def generate_petition(
        self,
        text: str,
        tipo_peca: str
    ) -> str:
        """
        Generate a legal petition using Gemini.
        
        Args:
            text: Extracted text from PDF
            tipo_peca: Type of legal petition (e.g., "Contestação", "Réplica", "Apelação")
            
        Returns:
            Generated petition text in markdown format
        """
        try:
            # System prompt for legal petition generation
            system_prompt = f"""Você é um Advogado Sênior especialista em Direito Processual Civil brasileiro. Sua tarefa é redigir uma minuta completa de {tipo_peca} baseando-se estritamente nos fatos, documentos e argumentos identificados no texto do processo abaixo. 
A peça deve seguir rigorosamente a estrutura formal do CPC: 1. Endereçamento (Deixe campos em branco [___] se a vara não estiver clara), 2. Qualificação das Partes, 3. Dos Fatos, 4. Dos Fundamentos Jurídicos (Desenvolva teses atreladas ao texto), 5. Dos Pedidos e Requerimentos. 
Utilize formatação Markdown limpa, títulos claros (##) e mantenha um tom extremamente técnico, formal e persuasivo."""
            
            # Generate content with the text and system prompt
            response = self.model.generate_content([system_prompt, text])
            
            return response.text
        except Exception as e:
            raise ValueError(f"Error generating petition: {str(e)}")

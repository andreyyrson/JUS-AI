from fastapi import APIRouter, HTTPException, Depends
import os
from app.services.groq_service import GroqService
from app.models.schemas import ChatRequest, ChatResponse, GeneratePetitionRequest, GeneratePetitionResponse
from app.api.deps import get_current_user

router = APIRouter()
groq_service = GroqService()

TEXT_DIR = "extracted_texts"


@router.post("/chat/{file_id}", response_model=ChatResponse)
async def chat_with_document(file_id: str, request: ChatRequest, user_id: str = Depends(get_current_user)):
    """
    Chat with document text using Gemini.
    
    Args:
        file_id: Text file ID
        request: Chat request with conversation history
        user_id: Authenticated user ID from JWT token
        
    Returns:
        ChatResponse with AI response
    """
    try:
        # Read extracted text
        text_path = os.path.join(TEXT_DIR, f"{file_id}.txt")
        if not os.path.exists(text_path):
            raise HTTPException(status_code=404, detail="Text file not found")
        
        with open(text_path, "r", encoding="utf-8") as text_file:
            text = text_file.read()
        
        # Convert messages to format expected by Gemini
        history = [
            {"role": msg.role, "parts": [msg.content]} 
            for msg in request.messages
        ]
        
        # Get response from Groq
        response = await groq_service.chat_with_document(text, history)
        
        return ChatResponse(response=response)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing chat: {str(e)}")


@router.post("/chat/{file_id}/gerar-minuta", response_model=GeneratePetitionResponse)
async def generate_petition(file_id: str, request: GeneratePetitionRequest, user_id: str = Depends(get_current_user)):
    """
    Generate a legal petition using Gemini.
    
    Args:
        file_id: Text file ID
        request: GeneratePetitionRequest with tipo_peca
        user_id: Authenticated user ID from JWT token
        
    Returns:
        GeneratePetitionResponse with generated petition
    """
    try:
        # Read extracted text
        text_path = os.path.join(TEXT_DIR, f"{file_id}.txt")
        if not os.path.exists(text_path):
            raise HTTPException(status_code=404, detail="Text file not found")
        
        with open(text_path, "r", encoding="utf-8") as text_file:
            text = text_file.read()
        
        # Get response from Groq
        petition = await groq_service.generate_petition(text, request.tipo_peca)
        
        return GeneratePetitionResponse(petition=petition, tipo_peca=request.tipo_peca)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating petition: {str(e)}")

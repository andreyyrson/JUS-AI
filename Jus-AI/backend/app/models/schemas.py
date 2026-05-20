from pydantic import BaseModel
from typing import Optional, List


class UploadResponse(BaseModel):
    """Response model for file upload endpoint."""
    
    filename: str
    file_size: int
    page_count: int
    price: float
    file_id: Optional[str] = None
    message: str


class PDFMetadata(BaseModel):
    """PDF metadata extracted from file."""
    
    filename: str
    page_count: int
    file_size: int
    price: float


class GeminiAnalysisRequest(BaseModel):
    """Request model for Gemini analysis."""
    
    file_id: str
    prompt: Optional[str] = None


class GeminiAnalysisResponse(BaseModel):
    """Response model for Gemini analysis."""
    
    analysis: str
    file_id: str


class ChatMessage(BaseModel):
    """Single message in conversation history."""
    
    role: str  # "user" or "assistant"
    content: str


class ChatRequest(BaseModel):
    """Request model for chat endpoint."""
    
    messages: List[ChatMessage]


class ChatResponse(BaseModel):
    """Response model for chat endpoint."""
    
    response: str
    role: str = "assistant"


class GeneratePetitionRequest(BaseModel):
    """Request model for petition generation endpoint."""
    
    tipo_peca: str  # e.g., "Contestação", "Réplica", "Apelação"


class GeneratePetitionResponse(BaseModel):
    """Response model for petition generation endpoint."""
    
    petition: str
    tipo_peca: str

from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from fastapi.responses import JSONResponse
import os
import uuid
import json
from typing import Optional
from app.services.pdf_service import PDFService
from app.services.pdf_text_service import PDFTextService
from app.services.groq_service import GroqService
from app.services.chunking_service import ChunkingService
from app.services.embedding_service import EmbeddingService
from app.services.supabase_service import supabase_service
from app.models.schemas import UploadResponse, PDFMetadata, GeminiAnalysisRequest, GeminiAnalysisResponse
from app.api.deps import get_current_user
from app.config import settings

router = APIRouter()
pdf_service = PDFService()
pdf_text_service = PDFTextService()
groq_service = GroqService()
chunking_service = ChunkingService()
embedding_service = EmbeddingService()

UPLOAD_DIR = "uploads"
TEXT_DIR = "extracted_texts"
USAGE_FILE = "user_usage.json"
os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(TEXT_DIR, exist_ok=True)


def get_user_usage_supabase(user_id: str) -> dict:
    """Get user's current page usage from Supabase."""
    try:
        result = supabase_service.client.rpc(
            'check_free_limit',
            {'p_user_id': user_id}
        ).execute()
        return result.data if result.data else {"pages_used": 0, "pages_remaining": 10, "limit_exceeded": False}
    except Exception as e:
        # Fallback to JSON if Supabase fails
        print(f"Error fetching usage from Supabase: {e}")
        return get_user_usage(user_id)


def update_user_usage_supabase(user_id: str, pages: int, pages_ocr: int = 0):
    """Update user's page usage in Supabase."""
    try:
        supabase_service.client.rpc(
            'increment_user_usage',
            {
                'p_user_id': user_id,
                'p_pages': pages,
                'p_pages_ocr': pages_ocr,
                'p_cost': 0.00
            }
        ).execute()
    except Exception as e:
        # Fallback to JSON if Supabase fails
        print(f"Error updating usage in Supabase: {e}")
        update_user_usage(user_id, pages)


def get_user_usage(user_id: str) -> dict:
    if not os.path.exists(USAGE_FILE):
        return {"users": {}}
    
    with open(USAGE_FILE, "r") as f:
        data = json.load(f)
    
    return data.get("users", {}).get(user_id, {"pages_used": 0})


def update_user_usage(user_id: str, pages: int):
    """Update user's page usage in JSON file."""
    if not os.path.exists(USAGE_FILE):
        data = {"users": {}}
    else:
        with open(USAGE_FILE, "r") as f:
            data = json.load(f)
    
    if "users" not in data:
        data["users"] = {}
    
    if user_id not in data["users"]:
        data["users"][user_id] = {"pages_used": 0}
    
    data["users"][user_id]["pages_used"] += pages
    
    with open(USAGE_FILE, "w") as f:
        json.dump(data, f, indent=2)


@router.post("/upload", response_model=UploadResponse)
async def upload_file(file: UploadFile = File(...), user_id: str = Depends(get_current_user)):
    """
    Upload a PDF file and extract text for analysis.
    
    Args:
        file: PDF file to upload
        user_id: Authenticated user ID from JWT token
        
    Returns:
        UploadResponse with file metadata and text file ID
    """
    # Validate file type
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")
    
    # Generate unique filename
    file_id = str(uuid.uuid4())
    filename = f"{file_id}_{file.filename}"
    file_path = os.path.join(UPLOAD_DIR, filename)
    
    try:
        # Save file temporarily
        with open(file_path, "wb") as buffer:
            content = await file.read()
            buffer.write(content)
        
        # Validate PDF
        if not pdf_service.validate_pdf(file_path):
            os.remove(file_path)
            raise HTTPException(status_code=400, detail="Invalid PDF file")
        
        # Extract metadata
        metadata = pdf_service.get_pdf_metadata(file_path)
        
        # Check free pages limit
        user_usage = get_user_usage_supabase(user_id)
        pages_used = user_usage.get("pages_used", 0)
        pages_remaining = settings.free_pages_limit - pages_used
        
        if metadata["page_count"] > pages_remaining:
            raise HTTPException(
                status_code=403,
                detail=f"Limite de páginas gratuitas excedido. Você já usou {pages_used} de {settings.free_pages_limit} páginas. Para continuar, faça upgrade do plano."
            )
        
        # Extract text from PDF
        extracted_text = pdf_text_service.extract_text(file_path)
        
        # Save file metadata to Supabase
        file_data = {
            "user_id": user_id,
            "filename": metadata["filename"],
            "file_size": metadata["file_size"],
            "page_count": metadata["page_count"],
            "extracted_text": extracted_text,
            "ocr_required": False,
            "ocr_processed": False
        }
        
        file_result = supabase_service.client.table("files").insert(file_data).execute()
        supabase_file_id = file_result.data[0]["id"] if file_result.data else None
        
        if not supabase_file_id:
            raise HTTPException(status_code=500, detail="Failed to save file to Supabase")
        
        # Chunk the text
        chunks = chunking_service.chunk_text(extracted_text)
        
        # Generate embeddings for chunks
        chunk_texts = [chunk["content"] for chunk in chunks]
        embeddings = embedding_service.generate_embeddings_batch(chunk_texts)
        
        # Save chunks to Supabase
        chunk_data = []
        for i, chunk in enumerate(chunks):
            chunk_data.append({
                "file_id": supabase_file_id,
                "chunk_index": chunk["index"],
                "content": chunk["content"],
                "embedding": embeddings[i],
                "metadata": {"source": "pdf", "page_count": metadata["page_count"]}
            })
        
        supabase_service.client.table("document_chunks").insert(chunk_data).execute()
        
        # Save extracted text locally (for backward compatibility)
        text_filename = f"{file_id}.txt"
        text_path = os.path.join(TEXT_DIR, text_filename)
        with open(text_path, "w", encoding="utf-8") as text_file:
            text_file.write(extracted_text)
        
        # Clean up PDF file
        os.remove(file_path)
        
        # Update user usage in Supabase
        update_user_usage_supabase(user_id, metadata["page_count"])
        
        return UploadResponse(
            filename=metadata["filename"],
            file_size=metadata["file_size"],
            page_count=metadata["page_count"],
            price=metadata["price"],
            file_id=file_id,
            message="File uploaded and text extracted successfully"
        )
        
    except HTTPException:
        raise
    except Exception as e:
        # Clean up files if error occurs
        if os.path.exists(file_path):
            os.remove(file_path)
        text_path = os.path.join(TEXT_DIR, f"{file_id}.txt")
        if os.path.exists(text_path):
            os.remove(text_path)
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")


@router.post("/analyze/{file_id}", response_model=GeminiAnalysisResponse)
async def analyze_document(file_id: str, request: GeminiAnalysisRequest = None, user_id: str = Depends(get_current_user)):
    """
    Analyze a document using Gemini.
    
    Args:
        file_id: Text file ID
        request: Optional analysis request with custom prompt
        user_id: Authenticated user ID from JWT token
        
    Returns:
        GeminiAnalysisResponse with analysis results
    """
    try:
        # Read extracted text
        text_path = os.path.join(TEXT_DIR, f"{file_id}.txt")
        if not os.path.exists(text_path):
            raise HTTPException(status_code=404, detail="Text file not found")
        
        with open(text_path, "r", encoding="utf-8") as text_file:
            text = text_file.read()
        
        # Get analysis from Groq
        prompt = request.prompt if request and request.prompt else None
        result = await groq_service.analyze_document(text, prompt)
        
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing document: {str(e)}")

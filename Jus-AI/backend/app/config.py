from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""
    
    # App Configuration
    app_env: str = "development"
    
    # OpenAI API
    openai_api_key: str
    
    # Groq API
    groq_api_key: str
    
    # Gemini API (backup)
    gemini_api_key: str
    
    # HuggingFace API (Embeddings - BGE-m3 gratuito)
    huggingface_token: str
    
    # Supabase
    supabase_url: str
    supabase_key: str
    supabase_jwt_secret: str
    supabase_project_id: str
    
    # Pricing
    price_per_page: float = 0.15
    free_pages_limit: int = 10
    
    # Application
    
    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = False


settings = Settings()

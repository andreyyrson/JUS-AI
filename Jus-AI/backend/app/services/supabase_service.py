from supabase import create_client, Client
from app.config import settings


class SupabaseService:
    """Service for Supabase database operations."""
    
    def __init__(self):
        """Initialize Supabase client with credentials from settings."""
        self.client: Client = create_client(
            settings.supabase_url,
            settings.supabase_key
        )
    
    def get_client(self) -> Client:
        """Get the Supabase client instance."""
        return self.client


# Global instance
supabase_service = SupabaseService()

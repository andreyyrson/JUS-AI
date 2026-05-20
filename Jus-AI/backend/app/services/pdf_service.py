import os
from pypdf import PdfReader
from typing import Optional
from app.config import settings


class PDFService:
    """Service for PDF operations including page counting and metadata extraction."""
    
    @staticmethod
    def get_pdf_metadata(file_path: str) -> dict:
        """
        Extract metadata from PDF file including page count and file size.
        
        Args:
            file_path: Path to the PDF file
            
        Returns:
            Dictionary with filename, page_count, file_size, and price
        """
        try:
            # Get file size
            file_size = os.path.getsize(file_path)
            
            # Read PDF and count pages
            with open(file_path, 'rb') as file:
                pdf_reader = PdfReader(file)
                page_count = len(pdf_reader.pages)
            
            # Calculate price
            price = round(page_count * settings.price_per_page, 2)
            
            filename = os.path.basename(file_path)
            
            return {
                "filename": filename,
                "page_count": page_count,
                "file_size": file_size,
                "price": price
            }
        except Exception as e:
            raise ValueError(f"Error reading PDF: {str(e)}")
    
    @staticmethod
    def validate_pdf(file_path: str) -> bool:
        """
        Validate if the file is a valid PDF.
        
        Args:
            file_path: Path to the file
            
        Returns:
            True if valid PDF, False otherwise
        """
        try:
            with open(file_path, 'rb') as file:
                pdf_reader = PdfReader(file)
                # Try to access first page to validate
                if len(pdf_reader.pages) > 0:
                    return True
                return False
        except Exception:
            return False

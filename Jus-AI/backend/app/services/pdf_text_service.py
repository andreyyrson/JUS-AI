import fitz  # PyMuPDF
from typing import Optional


class PDFTextService:
    """Service for extracting text from PDF files using PyMuPDF."""
    
    def extract_text(self, file_path: str) -> str:
        """
        Extract text from a PDF file.
        
        Args:
            file_path: Path to the PDF file
            
        Returns:
            Extracted text as string
        """
        try:
            doc = fitz.open(file_path)
            text = ""
            
            # Extract text from all pages
            for page in doc:
                text += page.get_text()
            
            doc.close()
            
            # Clean up the text
            text = self.clean_text(text)
            
            return text
        except Exception as e:
            raise ValueError(f"Error extracting text from PDF: {str(e)}")
    
    def clean_text(self, text: str) -> str:
        """
        Clean extracted text by removing excessive whitespace.
        
        Args:
            text: Raw extracted text
            
        Returns:
            Cleaned text
        """
        # Remove excessive whitespace
        text = ' '.join(text.split())
        return text
    
    def extract_text_from_bytes(self, pdf_bytes: bytes) -> str:
        """
        Extract text from PDF bytes.
        
        Args:
            pdf_bytes: PDF file as bytes
            
        Returns:
            Extracted text as string
        """
        try:
            doc = fitz.open(stream=pdf_bytes, filetype="pdf")
            text = ""
            
            # Extract text from all pages
            for page in doc:
                text += page.get_text()
            
            doc.close()
            
            # Clean up the text
            text = self.clean_text(text)
            
            return text
        except Exception as e:
            raise ValueError(f"Error extracting text from PDF bytes: {str(e)}")

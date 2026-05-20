from typing import List
import re

class ChunkingService:
    """Serviço para dividir texto em chunks inteligentes para RAG."""
    
    def __init__(self, max_chunk_size: int = 1500, overlap: int = 200):
        self.max_chunk_size = max_chunk_size
        self.overlap = overlap
    
    def chunk_text(self, text: str) -> List[dict]:
        """
        Divide o texto em chunks usando estratégia híbrida.
        
        Estratégia:
        1. Quebra primária por \n\n (parágrafos duplos)
        2. Quebra secundária por marcadores de página
        3. Teto de max_chunk_size caracteres
        4. Overlap de overlap caracteres entre chunks
        
        Args:
            text: Texto completo do documento
            
        Returns:
            Lista de chunks com índice e conteúdo
        """
        chunks = []
        
        # Estratégia 1: Quebra por parágrafos duplos
        paragraphs = text.split('\n\n')
        
        current_chunk = ""
        chunk_index = 0
        
        for paragraph in paragraphs:
            paragraph = paragraph.strip()
            if not paragraph:
                continue
            
            # Se o parágrafo sozinho excede o limite, precisamos dividir
            if len(paragraph) > self.max_chunk_size:
                # Adiciona o chunk atual se existir
                if current_chunk:
                    chunks.append({
                        "index": chunk_index,
                        "content": current_chunk.strip()
                    })
                    chunk_index += 1
                    current_chunk = ""
                
                # Divide o parágrafo longo
                sub_chunks = self._split_long_text(paragraph)
                for sub_chunk in sub_chunks:
                    chunks.append({
                        "index": chunk_index,
                        "content": sub_chunk
                    })
                    chunk_index += 1
            else:
                # Verifica se adicionar ao chunk atual excede o limite
                if len(current_chunk) + len(paragraph) + 2 > self.max_chunk_size:
                    if current_chunk:
                        chunks.append({
                            "index": chunk_index,
                            "content": current_chunk.strip()
                        })
                        chunk_index += 1
                        current_chunk = paragraph
                    else:
                        current_chunk = paragraph
                else:
                    if current_chunk:
                        current_chunk += "\n\n" + paragraph
                    else:
                        current_chunk = paragraph
        
        # Adiciona o último chunk se existir
        if current_chunk:
            chunks.append({
                "index": chunk_index,
                "content": current_chunk.strip()
            })
        
        # Aplica overlap entre chunks
        chunks_with_overlap = self._apply_overlap(chunks)
        
        return chunks_with_overlap
    
    def _split_long_text(self, text: str) -> List[str]:
        """
        Divide um texto longo em pedaços menores com overlap.
        
        Args:
            text: Texto longo
            
        Returns:
            Lista de chunks
        """
        chunks = []
        start = 0
        
        while start < len(text):
            end = start + self.max_chunk_size
            chunk = text[start:end]
            chunks.append(chunk)
            start = end - self.overlap
        
        return chunks
    
    def _apply_overlap(self, chunks: List[dict]) -> List[dict]:
        """
        Aplica overlap entre chunks para manter contexto.
        
        Args:
            chunks: Lista de chunks sem overlap
            
        Returns:
            Lista de chunks com overlap
        """
        if len(chunks) <= 1:
            return chunks
        
        chunks_with_overlap = []
        
        for i, chunk in enumerate(chunks):
            content = chunk["content"]
            
            # Adiciona texto do chunk anterior como overlap
            if i > 0:
                prev_content = chunks[i-1]["content"]
                overlap_text = prev_content[-self.overlap:] if len(prev_content) > self.overlap else prev_content
                content = overlap_text + "\n\n...[continuação]...\n\n" + content
            
            chunks_with_overlap.append({
                "index": chunk["index"],
                "content": content
            })
        
        return chunks_with_overlap

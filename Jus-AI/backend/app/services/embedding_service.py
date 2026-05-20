from huggingface_hub import InferenceClient
from typing import List
from app.config import settings

class EmbeddingService:
    """Serviço para gerar embeddings usando HuggingFace BGE-m3 (gratuito)."""
    
    def __init__(self):
        self.client = InferenceClient(token=settings.huggingface_token)
        self.model = "BAAI/bge-m3"
    
    def generate_embedding(self, text: str) -> List[float]:
        """
        Gera embedding para um único texto.
        
        Args:
            text: Texto para gerar embedding
            
        Returns:
            Lista de floats representando o embedding (1024 dimensões)
        """
        try:
            response = self.client.feature_extraction(
                text=text,
                model=self.model
            )
            return response.tolist() if hasattr(response, 'tolist') else list(response)
        except Exception as e:
            raise Exception(f"Erro ao gerar embedding: {str(e)}")
    
    def generate_embeddings_batch(self, texts: List[str]) -> List[List[float]]:
        """
        Gera embeddings para múltiplos textos em batch.
        
        Args:
            texts: Lista de textos para gerar embeddings
            
        Returns:
            Lista de embeddings (cada embedding é uma lista de floats)
        """
        try:
            response = self.client.feature_extraction(
                text=texts,
                model=self.model
            )
            # HuggingFace retorna array numpy ou lista
            if hasattr(response, 'tolist'):
                embeddings = response.tolist()
            else:
                embeddings = list(response)
            
            # Se for uma única lista (um texto), converter para lista de listas
            if isinstance(embeddings[0], (int, float)):
                return [embeddings]
            return embeddings
        except Exception as e:
            raise Exception(f"Erro ao gerar embeddings em batch: {str(e)}")

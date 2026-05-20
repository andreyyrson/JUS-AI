from typing import Dict, Any


class PromptEngine:
    """Engine for generating structured prompts for RAG contextual analysis."""
    
    @staticmethod
    def generate_analysis_prompt(document_type: str = "legal") -> str:
        """
        Generate a structured prompt for document analysis.
        
        Args:
            document_type: Type of document (legal, contract, etc.)
            
        Returns:
            Structured prompt string
        """
        if document_type == "legal":
            prompt = """
            Você é um advogado especialista em análise processual. Analise este documento jurídico (PDF de processo) e extraia as seguintes informações em formato JSON:

            {
                "resumo_geral": "resumo conciso do caso em até 3 parágrafos",
                "pedidos_parte_contraria": [
                    {
                        "pedido": "descrição do pedido",
                        "fundamento": "base legal ou argumento",
                        "prioridade": "alta/media/baixa"
                    }
                ],
                "riscos_mapeados": [
                    {
                        "risco": "descrição do risco",
                        "impacto": "alto/medio/baixo",
                        "mitigacao_sugerida": "sugestão de mitigação"
                    }
                ],
                "pontos_chave": [
                    "ponto importante 1",
                    "ponto importante 2"
                ],
                "jurisprudencia_relevante": [
                    "citação de jurisprudência relevante se houver"
                ]
            }

            Seja preciso e objetivo. Retorne apenas o JSON válido sem markdown.
            """
            return prompt
        
        # Default generic prompt
        return "Analise este documento e extraia as informações principais em formato JSON estruturado."
    
    @staticmethod
    def generate_petition_prompt(analysis: Dict[str, Any]) -> str:
        """
        Generate a prompt for creating a legal petition based on analysis.
        
        Args:
            analysis: Previous analysis results
            
        Returns:
            Structured prompt for petition generation
        """
        prompt = f"""
        Com base na seguinte análise do processo, gere uma minuta de petição inicial ou contestação:
        
        Análise: {analysis}
        
        A petição deve seguir a estrutura formal do CPC brasileiro e incluir:
        - Endereçamento correto
        - Qualificação das partes
        - Fatos
        - Fundamentos jurídicos
        - Pedidos
        - Requerimentos finais
        
        Seja formal e técnico jurídico.
        """
        return prompt

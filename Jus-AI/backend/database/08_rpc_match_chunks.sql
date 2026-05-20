-- Função RPC para Busca Vetorial (RAG)
-- O FastAPI usará esta função para busca semântica com pgvector

CREATE OR REPLACE FUNCTION match_document_chunks(
    query_embedding vector(1536),
    match_count INTEGER DEFAULT 5,
    p_file_id UUID DEFAULT NULL
)
RETURNS TABLE (
    id UUID,
    file_id UUID,
    chunk_index INTEGER,
    content TEXT,
    metadata JSONB,
    similarity FLOAT
)
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT
        dc.id,
        dc.file_id,
        dc.chunk_index,
        dc.content,
        dc.metadata,
        1 - (dc.embedding <=> query_embedding) AS similarity
    FROM document_chunks dc
    WHERE
        (p_file_id IS NULL OR dc.file_id = p_file_id)
        AND dc.file_id IN (SELECT id FROM files WHERE user_id = auth.uid())
    ORDER BY dc.embedding <=> query_embedding
    LIMIT match_count;
END;
$$ SECURITY DEFINER;

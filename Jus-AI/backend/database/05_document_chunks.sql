-- Tabela document_chunks: Chunks para RAG com pgvector
CREATE TABLE IF NOT EXISTS document_chunks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    file_id UUID NOT NULL REFERENCES files(id) ON DELETE CASCADE,
    chunk_index INTEGER NOT NULL,
    content TEXT NOT NULL,
    embedding vector(1536), -- OpenAI text-embedding-3-small
    metadata JSONB DEFAULT '{}', -- Informações adicionais (página, seção, etc.)
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índice HNSW para busca semântica eficiente (padrão atual do pgvector)
CREATE INDEX ON document_chunks USING hnsw (embedding vector_cosine_ops);

-- Índices
CREATE INDEX idx_document_chunks_file_id ON document_chunks(file_id);
CREATE INDEX idx_document_chunks_chunk_index ON document_chunks(file_id, chunk_index);

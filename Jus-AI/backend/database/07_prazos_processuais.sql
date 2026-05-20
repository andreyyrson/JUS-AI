-- Tabela prazos_processuais: Timeline de prazos
CREATE TABLE IF NOT EXISTS prazos_processuais (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    file_id UUID NOT NULL REFERENCES files(id) ON DELETE CASCADE,
    data_prazo DATE NOT NULL,
    dia_semana VARCHAR(20), -- 'Quinta-feira', etc.
    tipo_prazo VARCHAR(100), -- 'Recurso Ordinário', 'Contestação', etc.
    descricao TEXT,
    dias_uteis INTEGER, -- Dias úteis até o prazo
    status VARCHAR(20) DEFAULT 'pendente', -- 'pendente', 'concluído', 'expirado'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_prazos_processuais_file_id ON prazos_processuais(file_id);
CREATE INDEX idx_prazos_processuais_data_prazo ON prazos_processuais(data_prazo);
CREATE INDEX idx_prazos_processuais_status ON prazos_processuais(status);

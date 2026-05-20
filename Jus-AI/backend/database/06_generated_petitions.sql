-- Tabela generated_petitions: Petições salvas do editor TipTap
CREATE TABLE IF NOT EXISTS generated_petitions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    file_id UUID NOT NULL REFERENCES files(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
    tipo_peca VARCHAR(100) NOT NULL, -- 'Contestação', 'Réplica', 'Apelação', etc.
    content TEXT NOT NULL, -- HTML/Markdown da petição
    original_content TEXT, -- Conteúdo original gerado pela IA (para comparação)
    word_exported BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_generated_petitions_file_id ON generated_petitions(file_id);
CREATE INDEX idx_generated_petitions_user_id ON generated_petitions(user_id);
CREATE INDEX idx_generated_petitions_tipo_peca ON generated_petitions(tipo_peca);
CREATE INDEX idx_generated_petitions_updated_at ON generated_petitions(updated_at DESC);

-- Trigger para updated_at automático
DROP TRIGGER IF EXISTS update_generated_petitions_updated_at ON generated_petitions;
CREATE TRIGGER update_generated_petitions_updated_at BEFORE UPDATE ON generated_petitions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

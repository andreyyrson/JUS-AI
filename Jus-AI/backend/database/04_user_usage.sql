-- Tabela user_usage: Rastreamento de Uso
CREATE TABLE IF NOT EXISTS user_usage (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
    pages_used INTEGER DEFAULT 0,
    pages_ocr_used INTEGER DEFAULT 0, -- Páginas processadas com OCR
    total_cost DECIMAL(10,2) DEFAULT 0.00, -- Custo total em reais
    billing_month INTEGER NOT NULL, -- Mês (1-12)
    billing_year INTEGER NOT NULL, -- Ano
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, billing_month, billing_year)
);

-- Índices
CREATE INDEX idx_user_usage_user_id ON user_usage(user_id);
CREATE INDEX idx_user_usage_period ON user_usage(billing_year, billing_month);

-- Função para atualizar uso do usuário
CREATE OR REPLACE FUNCTION increment_user_usage(
    p_user_id UUID,
    p_pages INTEGER DEFAULT 0,
    p_pages_ocr INTEGER DEFAULT 0,
    p_cost DECIMAL(10,2) DEFAULT 0.00
)
RETURNS VOID AS $$
BEGIN
    INSERT INTO user_usage (user_id, pages_used, pages_ocr_used, total_cost, billing_month, billing_year)
    VALUES (
        p_user_id, 
        p_pages, 
        p_pages_ocr, 
        p_cost,
        EXTRACT(MONTH FROM NOW()),
        EXTRACT(YEAR FROM NOW())
    )
    ON CONFLICT (user_id, billing_month, billing_year)
    DO UPDATE SET
        pages_used = user_usage.pages_used + p_pages,
        pages_ocr_used = user_usage.pages_ocr_used + p_pages_ocr,
        total_cost = user_usage.total_cost + p_cost,
        updated_at = NOW();
END;
$$ LANGUAGE plpgsql;

-- Função para verificar limite gratuito
CREATE OR REPLACE FUNCTION check_free_limit(p_user_id UUID)
RETURNS JSON AS $$
DECLARE
    v_total_pages INTEGER;
    v_free_limit INTEGER := 10;
BEGIN
    SELECT COALESCE(SUM(pages_used), 0)
    INTO v_total_pages
    FROM user_usage
    WHERE user_id = p_user_id;
    
    RETURN json_build_object(
        'pages_used', v_total_pages,
        'pages_remaining', v_free_limit - v_total_pages,
        'limit_exceeded', v_total_pages >= v_free_limit
    );
END;
$$ LANGUAGE plpgsql;

-- Trigger para updated_at automático
DROP TRIGGER IF EXISTS update_user_usage_updated_at ON user_usage;
CREATE TRIGGER update_user_usage_updated_at BEFORE UPDATE ON user_usage
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

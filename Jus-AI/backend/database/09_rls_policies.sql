-- Habilitar Row Level Security (RLS) em todas as tabelas
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE files ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_chunks ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_petitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE prazos_processuais ENABLE ROW LEVEL SECURITY;

-- Políticas para user_profiles
DROP POLICY IF EXISTS "Users can view own profile" ON user_profiles;
CREATE POLICY "Users can view own profile" ON user_profiles
    FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;
CREATE POLICY "Users can update own profile" ON user_profiles
    FOR UPDATE USING (auth.uid() = id);

-- Políticas para files (otimizadas sem subconsultas)
DROP POLICY IF EXISTS "Users can view own files" ON files;
CREATE POLICY "Users can view own files" ON files
    FOR SELECT USING (user_id = auth.uid());

DROP POLICY IF EXISTS "Users can insert own files" ON files;
CREATE POLICY "Users can insert own files" ON files
    FOR INSERT WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "Users can delete own files" ON files;
CREATE POLICY "Users can delete own files" ON files
    FOR DELETE USING (user_id = auth.uid());

-- Políticas para user_usage (otimizadas sem subconsultas)
DROP POLICY IF EXISTS "Users can view own usage" ON user_usage;
CREATE POLICY "Users can view own usage" ON user_usage
    FOR SELECT USING (user_id = auth.uid());

-- Políticas para document_chunks (otimizadas sem subconsultas)
DROP POLICY IF EXISTS "Users can view own chunks" ON document_chunks;
CREATE POLICY "Users can view own chunks" ON document_chunks
    FOR SELECT USING (
        file_id IN (SELECT id FROM files WHERE user_id = auth.uid())
    );

DROP POLICY IF EXISTS "Users can insert own chunks" ON document_chunks;
CREATE POLICY "Users can insert own chunks" ON document_chunks
    FOR INSERT WITH CHECK (
        file_id IN (SELECT id FROM files WHERE user_id = auth.uid())
    );

-- Políticas para generated_petitions (otimizadas sem subconsultas)
DROP POLICY IF EXISTS "Users can view own petitions" ON generated_petitions;
CREATE POLICY "Users can view own petitions" ON generated_petitions
    FOR SELECT USING (user_id = auth.uid());

DROP POLICY IF EXISTS "Users can insert own petitions" ON generated_petitions;
CREATE POLICY "Users can insert own petitions" ON generated_petitions
    FOR INSERT WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "Users can update own petitions" ON generated_petitions;
CREATE POLICY "Users can update own petitions" ON generated_petitions
    FOR UPDATE USING (user_id = auth.uid());

-- Políticas para prazos_processuais (otimizadas sem subconsultas)
DROP POLICY IF EXISTS "Users can view own prazos" ON prazos_processuais;
CREATE POLICY "Users can view own prazos" ON prazos_processuais
    FOR SELECT USING (
        file_id IN (SELECT id FROM files WHERE user_id = auth.uid())
    );

DROP POLICY IF EXISTS "Users can insert own prazos" ON prazos_processuais;
CREATE POLICY "Users can insert own prazos" ON prazos_processuais
    FOR INSERT WITH CHECK (
        file_id IN (SELECT id FROM files WHERE user_id = auth.uid())
    );

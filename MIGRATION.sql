-- ============================================================
-- MIGRATION: Adicionar campos de vitrine na tabela vehicles
-- Rodar no Supabase SQL Editor
-- ============================================================

-- 1. Adicionar campos necessários
ALTER TABLE vehicles
  ADD COLUMN IF NOT EXISTS publish_to_site BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS featured        BOOLEAN DEFAULT false;

-- Nota: o campo "photos" já existe na tabela vehicles do CRM 7Business

-- 2. Índice para performance
CREATE INDEX IF NOT EXISTS idx_vehicles_vitrine
  ON vehicles(publish_to_site, status);

-- 3. Habilitar RLS
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;

-- 4. Policy: leitura pública apenas de veículos publicados e não vendidos
DROP POLICY IF EXISTS "Vitrine: leitura publica" ON vehicles;
CREATE POLICY "Vitrine: leitura publica" ON vehicles
  FOR SELECT
  USING (publish_to_site = true AND status IS DISTINCT FROM 'sold');

-- 5. Habilitar Realtime para sync automático
ALTER PUBLICATION supabase_realtime ADD TABLE vehicles;

-- ============================================================
-- PRONTO! Agora no módulo de estoque do CRM:
-- - Ative "Publicar no site" para exibir o veículo na vitrine
-- - Mude status para "sold" para ocultar automaticamente
-- ============================================================

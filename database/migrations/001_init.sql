-- Ejecutar en el SQL Editor de Supabase

CREATE TABLE parcelas (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id  UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  nombre      TEXT NOT NULL,
  lat         DECIMAL(10, 8) NOT NULL,
  lng         DECIMAL(11, 8) NOT NULL,
  hectareas   DECIMAL(6, 2),
  cultivo     TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE predicciones (
  id                        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parcela_id                UUID REFERENCES parcelas(id) ON DELETE CASCADE,
  indice_riesgo             INTEGER CHECK (indice_riesgo BETWEEN 0 AND 100),
  recomendacion_riego       TEXT,
  recomendacion_tratamiento TEXT,
  recomendacion_cosecha     TEXT,
  confianza                 DECIMAL(3,2),
  created_at                TIMESTAMPTZ DEFAULT NOW()
);

-- Seguridad: cada usuario solo ve sus propias parcelas
ALTER TABLE parcelas    ENABLE ROW LEVEL SECURITY;
ALTER TABLE predicciones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Ver propias parcelas" ON parcelas
  FOR ALL USING (auth.uid() = usuario_id);

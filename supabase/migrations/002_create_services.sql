-- 002_create_services.sql
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  price_per_kg numeric,
  price_per_unit numeric,
  estimated_hours numeric,
  created_at timestamptz DEFAULT now()
);

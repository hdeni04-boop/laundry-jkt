-- 001_create_users.sql
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text,
  email text UNIQUE NOT NULL,
  phone text,
  role text DEFAULT 'customer',
  created_at timestamptz DEFAULT now()
);

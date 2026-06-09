-- 003_create_orders.sql
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES users(id) ON DELETE SET NULL,
  cashier_id uuid REFERENCES users(id) ON DELETE SET NULL,
  driver_id uuid REFERENCES users(id) ON DELETE SET NULL,
  total_weight numeric,
  total_price numeric,
  payment_status text DEFAULT 'pending',
  current_status text DEFAULT 'created',
  created_at timestamptz DEFAULT now()
);

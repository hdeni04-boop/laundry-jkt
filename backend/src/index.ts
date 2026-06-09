import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'cashier' | 'driver' | 'owner';
}

interface Order {
  id: string;
  customerId: string;
  cashierId?: string;
  driverId?: string;
  service: string;
  totalWeight: number;
  totalPrice: number;
  status: 'received' | 'washing' | 'ironing' | 'ready' | 'delivered';
}

const users: User[] = [
  { id: 'u1', name: 'Rina', email: 'rina@example.com', role: 'customer' },
  { id: 'u2', name: 'Budi', email: 'budi@example.com', role: 'cashier' },
  { id: 'u3', name: 'Anton', email: 'anton@example.com', role: 'driver' }
];

const orders: Order[] = [
  {
    id: 'o1',
    customerId: 'u1',
    cashierId: 'u2',
    driverId: 'u3',
    service: 'Kiloan',
    totalWeight: 4,
    totalPrice: 52000,
    status: 'received'
  }
];

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.warn('Supabase credentials not set in environment. Protected routes will fail until configured.');
}

const supabase = createClient(SUPABASE_URL ?? '', SUPABASE_SERVICE_ROLE_KEY ?? '');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

app.get('/users', (_req, res) => res.json(users));
app.get('/users/:id', (req, res) => {
  const user = users.find((item) => item.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});
app.post('/users', (req, res) => {
  const { name, email, role } = req.body;
  if (!name || !email || !role) {
    return res.status(400).json({ error: 'name, email, and role are required' });
  }

  const newUser: User = {
    id: `u${users.length + 1}`,
    name,
    email,
    role
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// Public orders endpoint (for demo only)
app.get('/orders', (_req, res) => res.json(orders));
app.get('/orders/:id', (req, res) => {
  const order = orders.find((item) => item.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});
app.post('/orders', (req, res) => {
  const { customerId, service, totalWeight, totalPrice } = req.body;
  if (!customerId || !service || totalWeight == null || totalPrice == null) {
    return res.status(400).json({ error: 'customerId, service, totalWeight, and totalPrice are required' });
  }

  const newOrder: Order = {
    id: `o${orders.length + 1}`,
    customerId,
    service,
    totalWeight,
    totalPrice,
    status: 'received'
  };
  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// Supabase-auth protected middleware
async function verifyAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'Missing Authorization header' });
  const token = header.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Invalid Authorization header' });

  try {
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) return res.status(401).json({ error: 'Invalid or expired token' });
    // attach user to request (loose typing)
    (req as any).user = data.user;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Authentication failed' });
  }
}

// Protected route example
app.get('/protected/orders', verifyAuth, (_req, res) => {
  res.json({ orders });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Backend service is running on http://localhost:${port}`);
});

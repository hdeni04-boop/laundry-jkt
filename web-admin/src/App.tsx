import { useEffect, useState } from 'react';
import { supabase } from './lib/supabaseClient';

function App() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('Enter your email to request a login link.');
  const [services, setServices] = useState<Array<{ id: string; name: string; price_per_kg: number }>>([]);
  const [session, setSession] = useState<string | null>(null);
  const [orders, setOrders] = useState<Array<any>>([]);

  useEffect(() => {
    const getSession = async () => {
      const {
        data: { session }
      } = await supabase.auth.getSession();
      setSession(session?.user?.email ?? null);
    };

    getSession();
  }, []);

  const handleLogin = async () => {
    if (!email) {
      setMessage('Please add your email address first.');
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({ email });
    if (error) {
      setMessage(`Login failed: ${error.message}`);
      return;
    }

    setMessage(`Check ${email} for the Supabase login link.`);
  };

  const loadServices = async () => {
    const { data, error } = await supabase.from('services').select('id, name, price_per_kg');
    if (error) {
      setMessage(`Failed to load services: ${error.message}`);
      return;
    }
    setServices(data ?? []);
  };

  const fetchProtectedOrders = async () => {
    const {
      data: { session: currentSession }
    } = await supabase.auth.getSession();

    const token = (currentSession as any)?.access_token;
    if (!token) {
      setMessage('No active session found — please sign in first.');
      return;
    }

    try {
      const res = await fetch('http://localhost:4000/protected/orders', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      const json = await res.json();
      setOrders(json);
      setMessage('Loaded protected orders successfully.');
    } catch (err: any) {
      setMessage(`Failed to load protected orders: ${err.message}`);
    }
  };

  return (
    <div className="app-shell">
      <header>
        <h1>laundry-jkt Admin Dashboard</h1>
        <p>Starter dashboard with Supabase sample integration.</p>
      </header>

      <section className="card">
        <h2>Authentication</h2>
        <p>{session ? `Signed in as ${session}` : message}</p>
        <div style={{ marginTop: '1rem' }}>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="admin@example.com"
            style={{ padding: '0.75rem', width: '320px', maxWidth: '100%', borderRadius: '0.5rem', border: '1px solid #cbd5e1' }}
          />
          <button
            onClick={handleLogin}
            style={{ marginLeft: '1rem', padding: '0.75rem 1.25rem', borderRadius: '0.5rem', border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer' }}
          >
            Send login link
          </button>
        </div>
      </section>

      <section className="card">
        <h2>Sample Data</h2>
        <button
          onClick={loadServices}
          style={{ padding: '0.75rem 1.25rem', borderRadius: '0.5rem', border: 'none', background: '#0f172a', color: '#fff', cursor: 'pointer' }}
        >
          Load services
        </button>
        <button
          onClick={fetchProtectedOrders}
          style={{ marginLeft: '0.75rem', padding: '0.75rem 1.25rem', borderRadius: '0.5rem', border: 'none', background: '#065f46', color: '#fff', cursor: 'pointer' }}
        >
          Load protected orders
        </button>
        <div style={{ marginTop: '1rem' }}>
          {services.length > 0 ? (
            <ul>
              {services.map((service) => (
                <li key={service.id}>
                  {service.name} — Rp {service.price_per_kg.toLocaleString()} / kg
                </li>
              ))}
            </ul>
          ) : (
            <p>No service data loaded yet.</p>
          )}
          {orders.length > 0 && (
            <div style={{ marginTop: '1rem' }}>
              <h3>Orders (protected)</h3>
              <ul>
                {orders.map((o: any) => (
                  <li key={o.id}>{o.id} — {o.current_status} — Rp {o.total_price}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default App;

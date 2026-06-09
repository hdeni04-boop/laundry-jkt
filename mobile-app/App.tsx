import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, Text, View, Button } from 'react-native';
import { supabase } from './src/lib/supabaseClient';

export default function App() {
  const [services, setServices] = useState<Array<{ id: string; name: string }>>([]);
  const [message, setMessage] = useState('Press refresh to load Supabase sample data.');
  const [orders, setOrders] = useState<Array<any>>([]);

  const loadServices = async () => {
    const { data, error } = await supabase.from('services').select('id, name');
    if (error) {
      setMessage(`Failed to load services: ${error.message}`);
      return;
    }

    setServices(data ?? []);
    setMessage('Service list loaded successfully.');
  };

  const fetchProtectedOrders = async () => {
    const {
      data: { session: currentSession }
    } = await supabase.auth.getSession();

    const token = (currentSession as any)?.access_token;
    if (!token) {
      setMessage('No active session — please sign in first.');
      return;
    }

    try {
      const res = await fetch('http://10.0.2.2:4000/protected/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      const json = await res.json();
      setOrders(json);
      setMessage('Loaded protected orders.');
    } catch (err: any) {
      setMessage(`Failed to load protected orders: ${err.message}`);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.card}>
          <Text style={styles.title}>laundry-jkt Mobile App</Text>
          <Text style={styles.subtitle}>React Native starter connected to Supabase.</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Supabase Sample Data</Text>
          <Button title="Refresh services" onPress={loadServices} />
          <View style={{ height: 12 }} />
          <Button title="Load protected orders" onPress={fetchProtectedOrders} />
          <Text style={styles.message}>{message}</Text>
          {services.map((service) => (
            <Text key={service.id} style={styles.sectionText}>
              • {service.name}
            </Text>
          ))}
          {orders.length > 0 && (
            <View style={{ marginTop: 12 }}>
              <Text style={{ fontWeight: '700', marginBottom: 6 }}>Orders (protected)</Text>
              {orders.map((o: any) => (
                <Text key={o.id} style={styles.sectionText}>
                  • {o.id} — {o.current_status} — Rp {o.total_price}
                </Text>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc'
  },
  scrollContainer: {
    padding: 24,
    alignItems: 'stretch'
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    color: '#475569'
  },
  section: {
    backgroundColor: '#e2e8f0',
    borderRadius: 16,
    padding: 20
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 12
  },
  sectionText: {
    fontSize: 15,
    color: '#334155',
    marginVertical: 4
  },
  message: {
    marginTop: 12,
    marginBottom: 8,
    color: '#334155'
  }
});

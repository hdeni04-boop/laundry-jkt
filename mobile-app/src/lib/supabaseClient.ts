import 'react-native-url-polyfill/auto';
import Constants from 'expo-constants';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = Constants.expoConfig?.extra?.supabaseUrl as string | undefined;
const supabaseAnonKey = Constants.expoConfig?.extra?.supabaseAnonKey as string | undefined;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase credentials are not configured. Update mobile-app/app.json extra.supabaseUrl and extra.supabaseAnonKey.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

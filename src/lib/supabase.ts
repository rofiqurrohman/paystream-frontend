import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let _supabase: ReturnType<typeof createClient> | any;

if (supabaseUrl && supabaseAnonKey) {
  _supabase = createClient(supabaseUrl, supabaseAnonKey);
} else {
  // Avoid throwing at import time (which breaks Next.js build/prerender).
  // Defer a helpful error to runtime when the client is actually used.
  const handler = {
    get() {
      throw new Error(
        'Supabase environment variables are not set. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.'
      );
    },
    apply() {
      throw new Error(
        'Supabase environment variables are not set. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.'
      );
    },
  };

  _supabase = new Proxy({}, handler) as any;
}

export const supabase = _supabase;

export interface PaymentStream {
  id: string;
  sender_address: string;
  recipient_address: string;
  recipient_name: string;
  total_amount: number;
  amount_per_second: number;
  start_time: string;
  end_time: string;
  claimed_amount: number;
  status: 'active' | 'paused' | 'completed' | 'cancelled';
  currency: string;
  created_at: string;
  updated_at: string;
}

export interface StreamClaim {
  id: string;
  stream_id: string;
  recipient_address: string;
  amount: number;
  claimed_at: string;
  transaction_hash?: string;
}

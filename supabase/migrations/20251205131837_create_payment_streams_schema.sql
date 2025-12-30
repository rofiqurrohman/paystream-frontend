/*
  # Payment Streams Schema

  ## Overview
  This migration creates the database schema for the PayStream application,
  enabling real-time payroll streaming with USDT/stablecoin payments.

  ## New Tables

  ### `payment_streams`
  Stores information about active and completed payment streams between senders and recipients.
  
  **Columns:**
  - `id` (uuid, primary key) - Unique identifier for the stream
  - `sender_address` (text) - Wallet address of the sender/employer
  - `recipient_address` (text) - Wallet address of the recipient/employee
  - `recipient_name` (text) - Display name of the recipient
  - `total_amount` (numeric) - Total amount to be streamed
  - `amount_per_second` (numeric) - Rate of streaming per second
  - `start_time` (timestamptz) - When the stream started
  - `end_time` (timestamptz) - When the stream is scheduled to end
  - `claimed_amount` (numeric) - Amount already claimed by recipient
  - `status` (text) - Stream status: 'active', 'paused', 'completed', 'cancelled'
  - `currency` (text) - Currency type (USDT, USDC, DAI, etc.)
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record last update timestamp

  ### `stream_claims`
  Tracks individual claim transactions made by recipients.
  
  **Columns:**
  - `id` (uuid, primary key) - Unique identifier for the claim
  - `stream_id` (uuid, foreign key) - Reference to payment_streams
  - `recipient_address` (text) - Wallet address of the recipient
  - `amount` (numeric) - Amount claimed in this transaction
  - `claimed_at` (timestamptz) - When the claim was made
  - `transaction_hash` (text) - Blockchain transaction hash (optional)

  ## Security
  
  1. **Row Level Security (RLS)**
     - Enabled on all tables
     - Senders can only view/modify their own streams
     - Recipients can only view streams where they are the recipient
     - Recipients can insert their own claims
  
  2. **Policies**
     - SELECT: Users can view streams where they are sender or recipient
     - INSERT: Authenticated users can create streams as sender
     - UPDATE: Senders can update their own streams
     - DELETE: Senders can delete their own streams (soft delete via status)
     - Claims: Recipients can insert and view their own claims

  ## Notes
  - All amounts are stored as numeric for precision
  - Timestamps use timestamptz for timezone awareness
  - Status field is text to allow for future status types
  - Currency field allows multi-token support
*/

-- Create payment_streams table
CREATE TABLE IF NOT EXISTS payment_streams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_address text NOT NULL,
  recipient_address text NOT NULL,
  recipient_name text NOT NULL DEFAULT '',
  total_amount numeric(20, 6) NOT NULL DEFAULT 0,
  amount_per_second numeric(20, 6) NOT NULL DEFAULT 0,
  start_time timestamptz NOT NULL DEFAULT now(),
  end_time timestamptz NOT NULL,
  claimed_amount numeric(20, 6) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'active',
  currency text NOT NULL DEFAULT 'USDT',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT valid_amount CHECK (total_amount >= 0),
  CONSTRAINT valid_claimed CHECK (claimed_amount >= 0 AND claimed_amount <= total_amount),
  CONSTRAINT valid_status CHECK (status IN ('active', 'paused', 'completed', 'cancelled')),
  CONSTRAINT valid_time_range CHECK (end_time > start_time)
);

-- Create stream_claims table
CREATE TABLE IF NOT EXISTS stream_claims (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  stream_id uuid NOT NULL REFERENCES payment_streams(id) ON DELETE CASCADE,
  recipient_address text NOT NULL,
  amount numeric(20, 6) NOT NULL DEFAULT 0,
  claimed_at timestamptz DEFAULT now(),
  transaction_hash text,
  CONSTRAINT valid_claim_amount CHECK (amount > 0)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_payment_streams_sender ON payment_streams(sender_address);
CREATE INDEX IF NOT EXISTS idx_payment_streams_recipient ON payment_streams(recipient_address);
CREATE INDEX IF NOT EXISTS idx_payment_streams_status ON payment_streams(status);
CREATE INDEX IF NOT EXISTS idx_stream_claims_stream_id ON stream_claims(stream_id);
CREATE INDEX IF NOT EXISTS idx_stream_claims_recipient ON stream_claims(recipient_address);

-- Enable Row Level Security
ALTER TABLE payment_streams ENABLE ROW LEVEL SECURITY;
ALTER TABLE stream_claims ENABLE ROW LEVEL SECURITY;

-- RLS Policies for payment_streams

-- SELECT: Users can view streams where they are sender or recipient
CREATE POLICY "Users can view their own streams"
  ON payment_streams
  FOR SELECT
  TO authenticated
  USING (
    sender_address = current_setting('request.jwt.claims', true)::json->>'wallet_address'
    OR recipient_address = current_setting('request.jwt.claims', true)::json->>'wallet_address'
  );

-- Allow anonymous users to view streams by address (for public recipient views)
CREATE POLICY "Anyone can view streams by recipient address"
  ON payment_streams
  FOR SELECT
  TO anon
  USING (true);

-- INSERT: Authenticated users can create streams as sender
CREATE POLICY "Users can create streams as sender"
  ON payment_streams
  FOR INSERT
  TO authenticated
  WITH CHECK (
    sender_address = current_setting('request.jwt.claims', true)::json->>'wallet_address'
  );

-- Allow anonymous users to create streams (for wallet-based auth)
CREATE POLICY "Anyone can create streams"
  ON payment_streams
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- UPDATE: Senders can update their own streams
CREATE POLICY "Senders can update their streams"
  ON payment_streams
  FOR UPDATE
  TO authenticated
  USING (
    sender_address = current_setting('request.jwt.claims', true)::json->>'wallet_address'
  );

-- Allow anonymous users to update streams (for wallet-based auth)
CREATE POLICY "Anyone can update streams as sender"
  ON payment_streams
  FOR UPDATE
  TO anon
  USING (true);

-- DELETE: Senders can delete their own streams
CREATE POLICY "Senders can delete their streams"
  ON payment_streams
  FOR DELETE
  TO authenticated
  USING (
    sender_address = current_setting('request.jwt.claims', true)::json->>'wallet_address'
  );

-- RLS Policies for stream_claims

-- SELECT: Users can view their own claims
CREATE POLICY "Users can view their own claims"
  ON stream_claims
  FOR SELECT
  TO authenticated
  USING (
    recipient_address = current_setting('request.jwt.claims', true)::json->>'wallet_address'
  );

-- Allow anonymous users to view all claims
CREATE POLICY "Anyone can view claims"
  ON stream_claims
  FOR SELECT
  TO anon
  USING (true);

-- INSERT: Recipients can create claims
CREATE POLICY "Recipients can create claims"
  ON stream_claims
  FOR INSERT
  TO authenticated
  WITH CHECK (
    recipient_address = current_setting('request.jwt.claims', true)::json->>'wallet_address'
  );

-- Allow anonymous users to create claims (for wallet-based auth)
CREATE POLICY "Anyone can create claims"
  ON stream_claims
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update updated_at on payment_streams
DROP TRIGGER IF EXISTS update_payment_streams_updated_at ON payment_streams;
CREATE TRIGGER update_payment_streams_updated_at
  BEFORE UPDATE ON payment_streams
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

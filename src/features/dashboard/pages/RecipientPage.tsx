'use client';

import { useState, useEffect } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Zap, Wallet, Download, DollarSign, TrendingUp, Clock, User, Search, ArrowLeft } from 'lucide-react';
import { supabase, PaymentStream } from '@/lib/supabase';
import { toast } from 'sonner';
import Link from 'next/link';
import RecipientLogin from '../components/recipient-login';
import { useConnection } from 'wagmi';
import { ConnectButton } from '@/components/shared/wallet/connect-button';
import Image from 'next/image';
import PaydripLogo from '@/assets/paydrip-logo.png';

export default function RecipientPage() {
  const { address: walletAddress, isConnected } = useConnection();
  const [searchAddress, setSearchAddress] = useState('');
  const [streams, setStreams] = useState<PaymentStream[]>([]);
  const [loading, setLoading] = useState(false);
  const [availableAmounts, setAvailableAmounts] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    if (isConnected) {
      loadStreams();
      const interval = setInterval(() => {
        updateAvailableAmounts();
      }, 50);
      return () => {
        clearInterval(interval);
      };
    }
  }, [isConnected, walletAddress]);

  const loadStreams = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('payment_streams')
        .select('*')
        .eq('recipient_address', walletAddress)
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setStreams(data || []);
      updateAvailableAmounts(data || []);
    } catch (error) {
      console.error('Error loading streams:', error);
      toast.error('Failed to load payment streams');
    } finally {
      setLoading(false);
    }
  };

  const updateAvailableAmounts = (streamsList?: PaymentStream[]) => {
    const currentStreams = streamsList || streams;
    const amounts: { [key: string]: number } = {};

    currentStreams.forEach((stream) => {
      amounts[stream.id] = calculateAvailableAmount(stream);
    });

    setAvailableAmounts(amounts);
  };

  const calculateAvailableAmount = (stream: PaymentStream) => {
    const now = new Date();
    const start = new Date(stream.start_time);
    const end = new Date(stream.end_time);

    if (now < start) return 0;
    if (now > end) return stream.total_amount - stream.claimed_amount;

    const elapsedSeconds = (now.getTime() - start.getTime()) / 1000;
    const availableAmount = Math.min(elapsedSeconds * stream.amount_per_second, stream.total_amount);

    return Math.max(0, availableAmount - stream.claimed_amount);
  };

  const claimStream = async (streamId: string, amount: number) => {
    try {
      const stream = streams.find((s) => s.id === streamId);
      if (!stream) return;

      const { error: claimError } = await supabase.from('stream_claims').insert({
        stream_id: streamId,
        recipient_address: walletAddress,
        amount: amount,
        transaction_hash: `0x${Math.random().toString(36).substr(2, 64)}`,
      });

      if (claimError) throw claimError;

      const { error: updateError } = await supabase
        .from('payment_streams')
        .update({
          claimed_amount: stream.claimed_amount + amount,
        })
        .eq('id', streamId);

      if (updateError) throw updateError;

      toast.success(`Successfully claimed ${amount.toFixed(2)} ${stream.currency}`);
      loadStreams();
    } catch (error) {
      console.error('Error claiming stream:', error);
      toast.error('Failed to claim payment');
    }
  };

  const handleSearch = () => {
    if (searchAddress.trim()) {
      // setactiveRecipientAddress(searchAddress.trim());
    }
  };

  const totalAvailable = Object.values(availableAmounts).reduce((sum, amount) => sum + amount, 0);
  const totalClaimed = streams.reduce((sum, s) => sum + s.claimed_amount, 0);
  const totalExpected = streams.reduce((sum, s) => sum + s.total_amount, 0);

  if (!isConnected) {
    return <RecipientLogin />;
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950'>
      <nav className='border-b border-slate-800 bg-slate-950/50 backdrop-blur-xl'>
        <div className='container mx-auto px-6 py-4'>
          <div className='flex justify-between items-center'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 via-emerald-500 to-amber-500 flex items-center justify-center logo-pulse'>
                {/* <Zap className='w-6 h-6 text-slate-950' /> */}
                <Image src={PaydripLogo} alt='Logo' className='object-cover' />
              </div>
              <span className='text-xl font-bold text-white'>PayDrip</span>
            </div>
            <div className='flex items-center gap-4'>
              <Badge className='px-4 py-2 bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-sm font-medium'>
                <div className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-2' />
                {streams.length} Active Stream{streams.length !== 1 ? 's' : ''}
              </Badge>
              {/* <Button onClick={() => setWalletAddress('')} className='text-slate-400 bg-gray-700 hover:text-white'>
                Change Wallet
              </Button> */}

              <ConnectButton />
            </div>
          </div>
        </div>
      </nav>

      <main className='container mx-auto px-6'>
        <Link
          href='/app'
          className={`${buttonVariants({
            variant: 'ghost',
            className: 'text-slate-300 hover:text-white hover:bg-slate-800',
          })} my-6`}
        >
          <ArrowLeft className='w-4 h-4 mr-2' />
          Back to Home
        </Link>

        <div className='mb-8'>
          <h1 className='text-4xl font-bold text-white mb-2'>Your Payment Streams</h1>
          <p className='text-slate-400 flex items-center gap-2'>
            <Wallet className='w-4 h-4' />
            {walletAddress}
          </p>
        </div>

        <div className='grid lg:grid-cols-3 gap-6 mb-12'>
          <Card className='bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 border-cyan-500/30 backdrop-blur-xl p-6 relative overflow-hidden'>
            <div className='absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl' />
            <div className='relative'>
              <div className='flex items-center justify-between mb-4'>
                <span className='text-sm font-medium text-cyan-300/80 uppercase tracking-wider'>
                  Available to Claim
                </span>
                <DollarSign className='w-5 h-5 text-cyan-400' />
              </div>
              <div className='text-5xl font-bold text-cyan-300 mb-2 tabular-nums balance-counter'>
                ${totalAvailable.toFixed(2)}
              </div>
              <div className='flex items-center gap-2 text-cyan-400/80 text-sm'>
                <div className='w-2 h-2 rounded-full bg-cyan-400 animate-pulse' />
                <span className='font-medium'>Increasing every second</span>
              </div>
            </div>
          </Card>

          <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-6'>
            <div className='flex items-center justify-between mb-4'>
              <span className='text-sm font-medium text-slate-400 uppercase tracking-wider'>Total Claimed</span>
              <Download className='w-5 h-5 text-emerald-400' />
            </div>
            <div className='text-4xl font-bold text-white mb-2'>${totalClaimed.toFixed(2)}</div>
            <div className='text-emerald-400 text-sm font-medium'>Withdrawn to wallet</div>
          </Card>

          <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-6'>
            <div className='flex items-center justify-between mb-4'>
              <span className='text-sm font-medium text-slate-400 uppercase tracking-wider'>Total Expected</span>
              <TrendingUp className='w-5 h-5 text-amber-400' />
            </div>
            <div className='text-4xl font-bold text-white mb-2'>${totalExpected.toFixed(2)}</div>
            <div className='text-amber-400 text-sm font-medium'>All streams combined</div>
          </Card>
        </div>

        <div className='space-y-6'>
          {loading ? (
            <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-12 text-center'>
              <div className='w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4' />
              <p className='text-slate-400'>Loading payment streams...</p>
            </Card>
          ) : streams.length === 0 ? (
            <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-12 text-center'>
              <Clock className='w-16 h-16 text-slate-600 mx-auto mb-4' />
              <h3 className='text-xl font-semibold text-white mb-2'>No Active Streams</h3>
              <p className='text-slate-400'>You don't have any active payment streams yet</p>
            </Card>
          ) : (
            streams.map((stream) => {
              const availableAmount = availableAmounts[stream.id] || 0;
              const progress = ((stream.claimed_amount + availableAmount) / stream.total_amount) * 100;

              return (
                <Card key={stream.id} className='bg-slate-900/50 border-slate-700 backdrop-blur-xl overflow-hidden'>
                  <div className='relative'>
                    <div className='absolute top-0 left-0 right-0 h-1 bg-slate-800'>
                      <div
                        className='h-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-300'
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className='p-8'>
                    <div className='flex items-start justify-between mb-6'>
                      <div>
                        <div className='flex items-center gap-3 mb-2'>
                          <User className='w-5 h-5 text-slate-400' />
                          <h3 className='text-2xl font-bold text-white'>
                            From: {stream.sender_address.slice(0, 6)}...{stream.sender_address.slice(-4)}
                          </h3>
                        </div>
                        <p className='text-slate-400 text-sm'>
                          Streaming USDC • Started {new Date(stream.start_time).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge className='bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-sm'>Active</Badge>
                    </div>

                    <div className='grid md:grid-cols-2 gap-8 mb-8'>
                      <div>
                        <Card className='bg-slate-800/50 border-slate-700 p-6'>
                          <div className='flex items-center justify-between mb-3'>
                            <span className='text-slate-400 text-sm font-medium'>Available Balance</span>
                            <DollarSign className='w-4 h-4 text-cyan-400' />
                          </div>
                          <div className='text-4xl font-bold text-white mb-2 tabular-nums balance-counter'>
                            ${availableAmount.toFixed(2)}
                          </div>
                          <div className='flex items-center gap-2 text-cyan-400 text-sm'>
                            <div className='w-2 h-2 rounded-full bg-cyan-400 animate-pulse' />
                            <span>+${stream.amount_per_second.toFixed(6)}/sec</span>
                          </div>
                        </Card>
                      </div>

                      <div className='space-y-4'>
                        <div className='flex justify-between items-center'>
                          <span className='text-slate-400 text-sm'>Total Amount</span>
                          <span className='text-white font-semibold'>{stream.total_amount.toFixed(2)} USDC</span>
                        </div>
                        <div className='flex justify-between items-center'>
                          <span className='text-slate-400 text-sm'>Already Claimed</span>
                          <span className='text-emerald-400 font-semibold'>
                            {stream.claimed_amount.toFixed(2)} USDC
                          </span>
                        </div>
                        <div className='flex justify-between items-center'>
                          <span className='text-slate-400 text-sm'>Remaining</span>
                          <span className='text-amber-400 font-semibold'>
                            {(stream.total_amount - stream.claimed_amount - availableAmount).toFixed(2)} USDC
                          </span>
                        </div>
                        <div className='pt-3 border-t border-slate-700'>
                          <div className='flex justify-between items-center'>
                            <span className='text-slate-400 text-sm'>Ends On</span>
                            <span className='text-white font-semibold flex items-center gap-1'>
                              <Clock className='w-4 h-4' />
                              {new Date(stream.end_time).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={() => claimStream(stream.id, availableAmount)}
                      disabled={availableAmount < 0.01}
                      className='w-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-slate-950 font-bold text-lg py-7 shadow-xl shadow-cyan-500/30 claim-button disabled:opacity-50 disabled:cursor-not-allowed'
                    >
                      <Download className='w-5 h-5 mr-2' />
                      CLAIM ${availableAmount.toFixed(2)}
                    </Button>
                  </div>
                </Card>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}

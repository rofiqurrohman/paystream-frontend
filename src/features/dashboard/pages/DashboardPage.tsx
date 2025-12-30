'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Wallet, Clock, TrendingUp, User, DollarSign, Calendar } from 'lucide-react';
import { supabase, PaymentStream } from '@/lib/supabase';
import { toast } from 'sonner';
import { useRouter } from 'next/dist/client/components/navigation';
import Sidebar from '../components/sidebar-dashboard';
import FormNewStream from '../components/form-new-stream';
import { ConnectButton } from '@/components/shared/wallet/connect-button';
import { useConnection, useReadContract, useBalance } from 'wagmi';
import { usdcMockAbi } from '@/lib/mock-abi';
import { USDC_BASE_ADDRESS, USDC_MANTLE_ADDRESS, LINK_MANTLE_ADDRESS } from '@/lib/constants';
import { formatUnits } from 'viem';

export default function SenderDashboard() {
  const { address: walletAddress, isConnected, chain } = useConnection();
  const [streams, setStreams] = useState<PaymentStream[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  // const [walletAddress] = useState('0x742d35a4f3b9E5c8');

  const { data: userWalletBalance, refetch: refetchWalletBalance } = useReadContract({
    abi: usdcMockAbi,
    address: USDC_MANTLE_ADDRESS,
    functionName: 'balanceOf',
    args: walletAddress ? [walletAddress] : undefined,
    query: {
      enabled: !!walletAddress,
    },
  });

  const { data: balanceData, refetch: refetchBalance } = useBalance({
    address: LINK_MANTLE_ADDRESS,
    query: {
      enabled: !!walletAddress,
      staleTime: 10_000,
    },
  });
  // const balanceData = useBalance({
  //   address: LINK_MANTLE_ADDRESS,
  // });

  useEffect(() => {
    if (isConnected) {
      loadStreams();
      console.log('balance data : ', balanceData);
    }
  }, [isConnected, walletAddress]);

  const loadStreams = async () => {
    const { data, error } = await supabase
      .from('payment_streams')
      .select('*')
      .eq('sender_address', walletAddress)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error loading streams:', error);
      toast.error('Failed to load payment streams');
    } else {
      setStreams(data || []);
    }
  };

  const cancelStream = async (streamId: string) => {
    try {
      const { error } = await supabase.from('payment_streams').update({ status: 'cancelled' }).eq('id', streamId);

      if (error) throw error;

      toast.success('Stream cancelled successfully');
      loadStreams();
    } catch (error) {
      console.error('Error cancelling stream:', error);
      toast.error('Failed to cancel stream');
    }
  };

  const calculateAvailableAmount = (stream: PaymentStream) => {
    const now = new Date();
    const start = new Date(stream.start_time);
    const end = new Date(stream.end_time);

    if (now < start) return 0;
    if (now > end) return stream.total_amount;

    const elapsedSeconds = (now.getTime() - start.getTime()) / 1000;
    const availableAmount = Math.min(elapsedSeconds * stream.amount_per_second, stream.total_amount);

    return availableAmount;
  };

  const totalStreamed = streams.reduce((sum, s) => sum + (s.status === 'active' ? s.total_amount : 0), 0);
  const activeStreamsCount = streams.filter((s) => s.status === 'active').length;

  return (
    <div className='min-h-screen max-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex'>
      <Sidebar />

      <main className='flex-1 p-8 overflow-y-auto flex flex-col'>
        <header className='flex justify-between items-center '>
          <div>
            <h1 className='text-4xl font-bold text-white mb-2'>Dashboard</h1>
            <p className='text-slate-400'>Manage your payroll streams</p>
          </div>
          <div className='flex items-center gap-4'>
            {/* <Button className='bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'>
              <Wallet className='w-4 h-4 mr-2' />
              {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
            </Button> */}
            <ConnectButton />
          </div>
        </header>

        {isConnected ? (
          <>
            <div className='grid lg:grid-cols-3 gap-6 mb-8 mt-8'>
              <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-6'>
                <div className='flex items-center justify-between mb-3'>
                  <span className='text-slate-400 text-sm font-medium'>Active Streams</span>
                  <Clock className='w-4 h-4 text-cyan-400' />
                </div>
                <div className='text-3xl font-bold text-white mb-1'>{activeStreamsCount}</div>
                <div className='text-emerald-400 text-sm font-medium'>Currently streaming</div>
              </Card>

              <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-6'>
                <div className='flex items-center justify-between mb-3'>
                  <span className='text-slate-400 text-sm font-medium'>Total Allocated</span>
                  <TrendingUp className='w-4 h-4 text-emerald-400' />
                </div>
                <div className='text-3xl font-bold text-white mb-1'>${totalStreamed.toFixed(2)}</div>
                <div className='text-emerald-400 text-sm font-medium'>In USDC</div>
              </Card>

              <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-6'>
                <div className='flex items-center justify-between mb-3'>
                  <span className='text-slate-400 text-sm font-medium'>Total Recipients</span>
                  <User className='w-4 h-4 text-amber-400' />
                </div>
                <div className='text-3xl font-bold text-white mb-1'>{streams.length}</div>
                <div className='text-amber-400 text-sm font-medium'>All time</div>
              </Card>
              {/* <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-6'>
                <div className='flex items-center justify-between mb-3'>
                  <span className='text-slate-400 text-sm font-medium'>Your Balance</span>
                  <DollarSign className='w-4 h-4 text-amber-400' />
                </div>
                <div className='text-3xl font-bold text-white mb-1'>
                  {userWalletBalance !== undefined
                    ? `${Number(formatUnits(userWalletBalance as bigint, 6)).toFixed(2)} USDC`
                    : 'Loading...'}
                </div>
              </Card> */}
            </div>

            <div className='flex justify-between items-center mb-6'>
              <h2 className='text-2xl font-bold text-white'>Payment Streams</h2>
              <FormNewStream loadStreams={loadStreams} isDialogOpen={isDialogOpen} setIsDialogOpen={setIsDialogOpen} />
            </div>

            <div className='space-y-4'>
              {streams.length === 0 ? (
                <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-12 text-center'>
                  <DollarSign className='w-16 h-16 text-slate-600 mx-auto mb-4' />
                  <h3 className='text-xl font-semibold text-white mb-2'>No Payment Streams Yet</h3>
                  <p className='text-slate-400 mb-6'>Create your first payment stream to get started</p>
                  <Button
                    onClick={() => setIsDialogOpen(true)}
                    className='bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-slate-950 font-semibold'
                  >
                    <Plus className='w-4 h-4 mr-2' />
                    Create Stream
                  </Button>
                </Card>
              ) : (
                streams.map((stream) => {
                  const availableAmount = calculateAvailableAmount(stream);
                  const progress = (availableAmount / stream.total_amount) * 100;

                  return (
                    <Card key={stream.id} className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-6'>
                      <div className='flex items-start justify-between mb-4'>
                        <div className='flex-1'>
                          <div className='flex items-center gap-3 mb-2'>
                            <h3 className='text-xl font-bold text-white'>{stream.recipient_name}</h3>
                            <Badge
                              className={`${
                                stream.status === 'active'
                                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                                  : stream.status === 'paused'
                                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                                  : 'bg-slate-500/20 text-slate-400 border-slate-500/30'
                              }`}
                            >
                              {stream.status}
                            </Badge>
                          </div>
                          <p className='text-slate-400 text-sm font-mono'>{stream.recipient_address}</p>
                        </div>
                        {stream.status === 'active' && (
                          <Button
                            variant='ghost'
                            size='sm'
                            onClick={() => cancelStream(stream.id)}
                            className='text-red-400 hover:text-red-300 hover:bg-red-500/10'
                          >
                            Cancel
                          </Button>
                        )}
                      </div>

                      <div className='grid grid-cols-4 gap-4 mb-4'>
                        <div>
                          <div className='text-slate-400 text-xs mb-1'>Total Amount</div>
                          <div className='text-white font-semibold'>
                            {stream.total_amount.toFixed(2)} {stream.currency}
                          </div>
                        </div>
                        <div>
                          <div className='text-slate-400 text-xs mb-1'>Streamed</div>
                          <div className='text-emerald-400 font-semibold'>
                            {availableAmount.toFixed(2)} {stream.currency}
                          </div>
                        </div>
                        <div>
                          <div className='text-slate-400 text-xs mb-1'>Claimed</div>
                          <div className='text-cyan-400 font-semibold'>
                            {stream.claimed_amount.toFixed(2)} {stream.currency}
                          </div>
                        </div>
                        <div>
                          <div className='text-slate-400 text-xs mb-1'>Rate</div>
                          <div className='text-white font-semibold'>
                            {(stream.amount_per_second * 3600).toFixed(4)}/s
                          </div>
                        </div>
                      </div>

                      <div className='mb-3'>
                        <div className='flex justify-between text-sm mb-1'>
                          <span className='text-slate-400'>Progress</span>
                          <span className='text-white font-medium'>{progress.toFixed(1)}%</span>
                        </div>
                        <div className='w-full h-2 bg-slate-800 rounded-full overflow-hidden'>
                          <div
                            className='h-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-300'
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          />
                        </div>
                      </div>

                      <div className='flex items-center gap-4 text-sm text-slate-400'>
                        <div className='flex items-center gap-1'>
                          <Calendar className='w-4 h-4' />
                          <span>Started: {new Date(stream.start_time).toLocaleDateString()}</span>
                        </div>
                        <div className='flex items-center gap-1'>
                          <Clock className='w-4 h-4' />
                          <span>Ends: {new Date(stream.end_time).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </Card>
                  );
                })
              )}
            </div>
          </>
        ) : (
          <div className='text-center  flex-1 grid place-items-center'>
            <p className='text-slate-400'>Please connect your wallet to view your dashboard.</p>
          </div>
        )}
      </main>
    </div>
  );
}

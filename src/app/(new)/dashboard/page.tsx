'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Home,
  Clock,
  TrendingUp,
  Settings,
  Wallet,
  LogOut,
  Zap,
  ChevronRight,
  Download,
  DollarSign,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/dist/client/components/navigation';

export default function Dashboard() {
  const router = useRouter();
  const [balance, setBalance] = useState(4520.35);
  const [yieldEarned, setYieldEarned] = useState(150.2);
  const [activeNav, setActiveNav] = useState('home');

  useEffect(() => {
    const interval = setInterval(() => {
      setBalance((prev) => prev + 0.012);
      setYieldEarned((prev) => prev + 0.00024);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'home', icon: Home, label: 'Dashboard' },
    { id: 'stream', icon: Clock, label: 'Stream' },
    { id: 'yield', icon: TrendingUp, label: 'Yield' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex'>
      <aside className='w-64 border-r border-slate-800 bg-slate-950/50 backdrop-blur-xl p-6 flex flex-col'>
        <div className='flex items-center gap-2 mb-12'>
          <div className='w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 via-emerald-500 to-amber-500 flex items-center justify-center'>
            <Zap className='w-6 h-6 text-slate-950' />
          </div>
          <span className='text-xl font-bold text-white'>PayDrip</span>
        </div>

        <nav className='space-y-2 flex-1'>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeNav === item.id
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <item.icon className='w-5 h-5' />
              <span className='font-medium'>{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          onClick={() => router.push('/')}
          className='flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white transition-colors'
        >
          <LogOut className='w-5 h-5' />
          <span className='font-medium'>Back to Home</span>
        </button>
      </aside>

      <main className='flex-1 p-8 overflow-y-auto'>
        <header className='flex justify-between items-center mb-12'>
          <div>
            <h1 className='text-4xl font-bold text-white mb-2'>Welcome back</h1>
            <p className='text-slate-400'>Your earnings are streaming in real-time</p>
          </div>
          <div className='flex items-center gap-4'>
            <Badge className='px-4 py-2 bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-sm font-medium'>
              <div className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-2' />
              Streaming Active
            </Badge>
            <Button className='bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'>
              <Wallet className='w-4 h-4 mr-2' />
              0x742d...35a4
            </Button>
          </div>
        </header>

        <div className='grid lg:grid-cols-3 gap-6'>
          <Card className='lg:col-span-2 bg-gradient-to-br from-slate-900/90 to-slate-800/50 border-slate-700 backdrop-blur-xl overflow-hidden relative p-8'>
            <div className='absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-emerald-500 to-amber-500' />

            <div className='flex items-start justify-between mb-8'>
              <div>
                <div className='flex items-center gap-2 mb-3'>
                  <DollarSign className='w-5 h-5 text-slate-400' />
                  <span className='text-sm font-medium text-slate-400 uppercase tracking-wider'>Available Balance</span>
                </div>
                <div className='text-7xl font-bold text-white mb-4 tabular-nums tracking-tight balance-counter'>
                  ${balance.toFixed(2)}
                </div>
                <div className='flex items-center gap-3 text-emerald-400'>
                  <div className='flex items-center gap-1'>
                    <div className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse' />
                    <span className='text-sm font-medium'>+$0.012/sec</span>
                  </div>
                  <ChevronRight className='w-4 h-4' />
                  <span className='text-sm font-medium'>~$1,036.80/day</span>
                </div>
              </div>
            </div>

            <Button
              size='lg'
              className='w-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-slate-950 font-bold text-lg py-7 shadow-2xl shadow-cyan-500/30 claim-button'
            >
              <Download className='w-5 h-5 mr-2' />
              CLAIM EARNINGS
            </Button>
          </Card>

          <div className='space-y-6'>
            <Card className='bg-gradient-to-br from-amber-500/20 to-amber-600/10 border-amber-500/30 backdrop-blur-xl p-6 relative overflow-hidden'>
              <div className='absolute top-0 right-0 w-32 h-32 bg-amber-500/20 rounded-full blur-3xl' />
              <div className='relative'>
                <div className='flex items-center justify-between mb-4'>
                  <span className='text-sm font-medium text-amber-300/80 uppercase tracking-wider'>
                    Total RWA Yield Earned
                  </span>
                  <div className='crystal-icon' />
                </div>
                <div className='text-4xl font-bold text-amber-300 mb-2 tabular-nums'>${yieldEarned.toFixed(2)}</div>
                <div className='flex items-center gap-2 text-amber-400/80 text-sm'>
                  <TrendingUp className='w-4 h-4' />
                  <span className='font-medium'>8.5% APY</span>
                </div>
              </div>
            </Card>

            <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-6'>
              <h3 className='text-lg font-semibold text-white mb-4'>Stream Details</h3>
              <div className='space-y-4'>
                <div className='flex justify-between items-center'>
                  <span className='text-slate-400 text-sm'>Stream Rate</span>
                  <span className='text-white font-medium'>$43,200/mo</span>
                </div>
                <div className='flex justify-between items-center'>
                  <span className='text-slate-400 text-sm'>Next Deposit</span>
                  <span className='text-white font-medium'>12h 34m</span>
                </div>
                <div className='flex justify-between items-center'>
                  <span className='text-slate-400 text-sm'>Total Streamed</span>
                  <span className='text-white font-medium'>$86,420.55</span>
                </div>
                <div className='pt-3 border-t border-slate-800'>
                  <div className='flex justify-between items-center'>
                    <span className='text-slate-400 text-sm'>RWA Allocation</span>
                    <span className='text-emerald-400 font-medium'>100%</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-6'>
              <h3 className='text-lg font-semibold text-white mb-4'>Connected Wallet</h3>
              <div className='space-y-3'>
                <div className='flex items-center gap-3 p-3 rounded-lg bg-slate-800/50 border border-slate-700'>
                  <div className='w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500' />
                  <div>
                    <div className='text-white font-medium text-sm'>MetaMask</div>
                    <div className='text-slate-400 text-xs'>0x742d...35a4</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className='mt-8 grid md:grid-cols-3 gap-6'>
          <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-6'>
            <div className='flex items-center justify-between mb-3'>
              <span className='text-slate-400 text-sm font-medium'>This Week</span>
              <Clock className='w-4 h-4 text-cyan-400' />
            </div>
            <div className='text-3xl font-bold text-white mb-1'>$1,245.80</div>
            <div className='text-emerald-400 text-sm font-medium'>+12.5% from last week</div>
          </Card>

          <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-6'>
            <div className='flex items-center justify-between mb-3'>
              <span className='text-slate-400 text-sm font-medium'>This Month</span>
              <TrendingUp className='w-4 h-4 text-emerald-400' />
            </div>
            <div className='text-3xl font-bold text-white mb-1'>$5,234.50</div>
            <div className='text-emerald-400 text-sm font-medium'>+8.3% from last month</div>
          </Card>

          <Card className='bg-slate-900/50 border-slate-700 backdrop-blur-xl p-6'>
            <div className='flex items-center justify-between mb-3'>
              <span className='text-slate-400 text-sm font-medium'>All Time</span>
              <Zap className='w-4 h-4 text-amber-400' />
            </div>
            <div className='text-3xl font-bold text-white mb-1'>$86,570.75</div>
            <div className='text-amber-400 text-sm font-medium'>+$150.20 yield earned</div>
          </Card>
        </div>
      </main>
    </div>
  );
}

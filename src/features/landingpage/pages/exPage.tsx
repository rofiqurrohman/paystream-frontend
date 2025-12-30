'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Wallet, TrendingUp, Shield, Zap } from 'lucide-react';
import { useRouter } from 'next/dist/client/components/navigation';
import { BackgroundBeams } from '@/components/ui/background-beams';
import Navbar2 from '@/components/layout/navbar/navbar2';

export default function LandingPage() {
  const router = useRouter();
  return (
    <div className='h-screen absolute inset-0 -z-10 bg-linear-to-b from-slate-950 via-slate-900 to-slate-950'>
      <BackgroundBeams />
      {/* <nav className='container mx-auto px-6 py-6 flex justify-between items-center '> */}
      <div className='overflow-auto h-full w-full flex flex-col'>
        <Navbar2 />
        <main className='container mx-auto px-6 pt-30 pb-32'>
          <div className='text-center max-w-6xl mx-auto'>
            <div className='inline-block mb-6 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-sm'>
              <span className='text-cyan-400 text-sm font-medium'>Real-World Asset Yield</span>
            </div>

            <h1 className='text-7xl font-bold mb-8 leading-tight'>
              <span className='text-white'>Stream Your Salary.</span>
              <br />
              <span className='bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-400 bg-clip-text text-transparent'>
                Earn RWA Yield Every Second.
              </span>
            </h1>

            <p className='text-xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed'>
              Transform your payroll into a continuous stream of value. Earn institutional-grade yields on real-world
              assets while your salary flows into your wallet.
            </p>

            <div className='flex gap-4 justify-center mb-20'>
              <Button
                size='lg'
                onClick={() => router.push('/dashboard')}
                className='bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-slate-950 font-semibold text-lg px-8 py-6 shadow-lg shadow-cyan-500/30 cursor-pointer'
              >
                Get Started <ArrowRight className='ml-2 w-5 h-5' />
              </Button>
              <Button
                size='lg'
                variant='outline'
                className='border-slate-700 hover:border-cyan-500/50 hover:bg-cyan-500/10 text-white text-lg px-8 py-6'
              >
                Learn More
              </Button>
            </div>

            <div className='relative w-full max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden'>
              <div className='absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-950 backdrop-blur-xl border border-slate-800 rounded-2xl'>
                <div className='w-full h-full relative overflow-hidden'>
                  <div className='vault-container'>
                    <div className='vault-core'>
                      <div className='vault-crystal' />
                      <div className='vault-ring vault-ring-1' />
                      <div className='vault-ring vault-ring-2' />
                      <div className='vault-ring vault-ring-3' />
                    </div>

                    <div className='money-stream stream-1' />
                    <div className='money-stream stream-2' />
                    <div className='money-stream stream-3' />
                    <div className='money-stream stream-4' />

                    <div className='absolute inset-0 flex items-center justify-center'>
                      <div className='text-center z-10'>
                        <div className='text-6xl font-bold bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 bg-clip-text text-transparent mb-2 animate-pulse'>
                          8.5%
                        </div>
                        <div className='text-sm text-emerald-400 font-medium'>APY on RWA Bonds</div>
                      </div>
                    </div>
                  </div>

                  <div className='absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none' />
                </div>
              </div>
            </div>
          </div>

          <div className='grid md:grid-cols-3 gap-8 mt-32 max-w-6xl mx-auto'>
            <div className='p-8 rounded-2xl bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-slate-800 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300'>
              <div className='w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-6'>
                <Wallet className='w-7 h-7 text-cyan-400' />
              </div>
              <h3 className='text-2xl font-bold text-white mb-3'>Real-Time Streaming</h3>
              <p className='text-slate-400 leading-relaxed'>
                Receive your salary continuously, second by second. Access your earned wages instantly without waiting
                for payday.
              </p>
            </div>

            <div className='p-8 rounded-2xl bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-slate-800 backdrop-blur-sm hover:border-emerald-500/50 transition-all duration-300'>
              <div className='w-14 h-14 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-6'>
                <TrendingUp className='w-7 h-7 text-emerald-400' />
              </div>
              <h3 className='text-2xl font-bold text-white mb-3'>RWA Yield Generation</h3>
              <p className='text-slate-400 leading-relaxed'>
                Your balance automatically earns yield through tokenized real-world assets like bonds and treasuries.
              </p>
            </div>

            <div className='p-8 rounded-2xl bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-slate-800 backdrop-blur-sm hover:border-amber-500/50 transition-all duration-300'>
              <div className='w-14 h-14 rounded-xl bg-amber-500/20 flex items-center justify-center mb-6'>
                <Shield className='w-7 h-7 text-amber-400' />
              </div>
              <h3 className='text-2xl font-bold text-white mb-3'>Enterprise Security</h3>
              <p className='text-slate-400 leading-relaxed'>
                Bank-grade security with blockchain transparency. Your funds are protected by multi-signature wallets
                and audited smart contracts.
              </p>
            </div>
          </div>
        </main>

        <footer className='border-t border-slate-800 py-12'>
          <div className='container mx-auto px-6 text-center text-slate-500 text-sm'>
            <p>© 2025 PayDrip. Revolutionizing payroll with DeFi technology.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

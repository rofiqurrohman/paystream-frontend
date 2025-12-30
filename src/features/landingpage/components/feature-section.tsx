import { Clock, Globe, Lock, Coins, Shield, TrendingUp } from 'lucide-react';

export default function FeatureSection() {
  return (
    <section id='features' className='py-32 relative'>
      <div className='container mx-auto px-6'>
        <div className='text-center mb-20'>
          <h2 className='text-5xl font-bold text-white mb-4'>
            Why <span className='text-cyan-400'>PayDrip</span>?
          </h2>
          <p className='text-xl text-slate-400'>Next-generation payroll meets decentralized finance</p>
        </div>

        <div className='grid md:grid-cols-3 gap-8 max-w-7xl mx-auto'>
          <div className='feature-card group'>
            <div className='w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300'>
              <Clock className='w-8 h-8 text-cyan-400' />
            </div>
            <h3 className='text-2xl font-bold text-white mb-4'>Real-Time Streaming</h3>
            <p className='text-slate-400 leading-relaxed'>
              Receive payments continuously, second by second. No more waiting for payday. Access your earned wages
              instantly, anytime.
            </p>
          </div>

          <div className='feature-card group'>
            <div className='w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300'>
              <TrendingUp className='w-8 h-8 text-emerald-400' />
            </div>
            <h3 className='text-2xl font-bold text-white mb-4'>Auto-Yield Generation</h3>
            <p className='text-slate-400 leading-relaxed'>
              Your balance automatically earns yield through tokenized real-world assets like bonds, treasuries, and
              more.
            </p>
          </div>

          <div className='feature-card group'>
            <div className='w-16 h-16 rounded-2xl bg-amber-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300'>
              <Shield className='w-8 h-8 text-amber-400' />
            </div>
            <h3 className='text-2xl font-bold text-white mb-4'>Bank-Grade Security</h3>
            <p className='text-slate-400 leading-relaxed'>
              Multi-signature wallets, audited smart contracts, and blockchain transparency ensure your funds are always
              secure.
            </p>
          </div>

          <div className='feature-card group'>
            <div className='w-16 h-16 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300'>
              <Globe className='w-8 h-8 text-purple-400' />
            </div>
            <h3 className='text-2xl font-bold text-white mb-4'>Global Payments</h3>
            <p className='text-slate-400 leading-relaxed'>
              Send and receive payments anywhere in the world instantly. No intermediaries, no delays, no borders.
            </p>
          </div>

          <div className='feature-card group'>
            <div className='w-16 h-16 rounded-2xl bg-pink-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300'>
              <Coins className='w-8 h-8 text-pink-400' />
            </div>
            <h3 className='text-2xl font-bold text-white mb-4'>Multi-Currency Support</h3>
            <p className='text-slate-400 leading-relaxed'>
              Stream payments in USDC or any supported stablecoin. Flexibility meets stability.
            </p>
          </div>

          <div className='feature-card group'>
            <div className='w-16 h-16 rounded-2xl bg-orange-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300'>
              <Lock className='w-8 h-8 text-orange-400' />
            </div>
            <h3 className='text-2xl font-bold text-white mb-4'>Self-Custodial</h3>
            <p className='text-slate-400 leading-relaxed'>
              You control your funds. Connect your wallet, maintain full custody. Your keys, your crypto, your control.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

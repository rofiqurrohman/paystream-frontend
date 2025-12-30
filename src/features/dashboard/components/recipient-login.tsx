import { Zap, ArrowLeft } from 'lucide-react';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { ConnectButton } from '@/components/shared/wallet/connect-button';

export default function RecipientLogin() {
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-6'>
      <div className='animated-bg'>
        <div className='gradient-orb orb-1' />
        <div className='gradient-orb orb-2' />
        <div className='gradient-orb orb-3' />
        <div className='grid-overlay' />
      </div>

      <div className='relative z-10 w-full max-w-2xl'>
        <div className='text-center mb-8'>
          <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 via-emerald-500 to-amber-500 flex items-center justify-center mx-auto mb-6 logo-pulse'>
            <Zap className='w-10 h-10 text-slate-950' />
          </div>
          <h1 className='text-5xl font-bold text-white mb-4'>Receive Payments</h1>
          <p className='text-xl text-slate-400'> Connect your wallet to view incoming payment streams</p>
        </div>

        <Card className='bg-slate-900/80 border-slate-800 backdrop-blur-xl p-8 text-center'>
          <ConnectButton />
        </Card>

        <div className='mt-6 text-center'>
          <Link
            href='/app'
            className={buttonVariants({
              variant: 'ghost',
              className: 'text-slate-300 hover:text-white hover:bg-slate-800',
            })}
          >
            <ArrowLeft className='w-4 h-4 mr-2' />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

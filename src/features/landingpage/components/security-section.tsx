import { ArrowRight, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SecuritySection() {
  return (
    <section id='security' className='py-32 relative'>
      <div className='container mx-auto px-6'>
        <div className='max-w-5xl mx-auto text-center'>
          <div className='w-24 h-24 rounded-3xl bg-gradient-to-br from-cyan-500 via-emerald-500 to-amber-500 flex items-center justify-center mx-auto mb-8 floating'>
            <Shield className='w-12 h-12 text-slate-950' />
          </div>
          <h2 className='text-5xl font-bold text-white mb-6'>Built for Security</h2>
          <p className='text-xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed'>
            Our platform is audited by leading security firms, uses battle-tested smart contracts, and implements
            best-in-class security practices to keep your funds safe.
          </p>
          <div className='flex gap-4 justify-center'>
            <Button
              size='lg'
              className='bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-slate-950 font-semibold text-lg px-8 py-6 shadow-xl shadow-cyan-500/30'
            >
              Get Started Now <ArrowRight className='ml-2 w-5 h-5' />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

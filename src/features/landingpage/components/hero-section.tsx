import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <section className='relative min-h-screen flex items-center justify-center pt-20 particle-bg'>
      <div className='container mx-auto px-6 relative z-10'>
        <div className='text-center max-w-6xl mx-auto'>
          <div className='inline-block mb-6 fade-in-up' style={{ animationDelay: '0.1s' }}>
            <div className='px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-sm'>
              <span className='text-cyan-400 text-sm font-medium flex items-center gap-2'>
                <div className='w-2 h-2 rounded-full bg-cyan-400 animate-pulse' />
                Powered by Web3 & Real-World Assets
              </span>
            </div>
          </div>

          <h1 className='text-6xl font-bold mb-8 leading-tight fade-in-up' style={{ animationDelay: '0.2s' }}>
            <span className='text-white block mb-2'>Real-time Payroll</span>
            <span className='bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-400 bg-clip-text text-transparent animated-gradient'>
              Generates Yield Salaries Into Assets
            </span>
          </h1>

          <p
            className='text-xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed fade-in-up'
            style={{ animationDelay: '0.3s' }}
          >
            Stream salary payments in real-time. Earn institutional-grade yields on tokenized real-world assets.
            Transform traditional payroll into continuous value flow.
          </p>

          <div className='flex gap-4 justify-center mb-16 fade-in-up' style={{ animationDelay: '0.4s' }}>
            <Button
              size='lg'
              className='bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-slate-950 font-semibold text-lg px-8 py-6 shadow-2xl shadow-cyan-500/40 hover-lift neon-glow border-glow'
            >
              Start Streaming <ArrowRight className='ml-2 w-5 h-5' />
            </Button>
            <Button
              size='lg'
              variant='outline'
              className='border-slate-700  text-white text-lg px-8 py-6 hover-lift  bg-transparent'
            >
              View Demo
            </Button>
          </div>

          <div
            className='relative w-full max-w-6xl mx-auto aspect-video rounded-3xl overflow-hidden fade-in-up'
            style={{ animationDelay: '0.5s' }}
          >
            <div className='absolute inset-0 glass-morphism  border-cyan-500/20 hero-card'>
              <div className='w-full h-full relative overflow-hidden p-12'>
                <div className='floating-coins'>
                  <div className='coin coin-1'>💰</div>
                  <div className='coin coin-2'>💵</div>
                  <div className='coin coin-3'>💎</div>
                  <div className='coin coin-4'>🪙</div>
                </div>

                <div className='vault-container-enhanced'>
                  <div className='vault-core-enhanced'>
                    <div className='vault-crystal-enhanced' />
                    <div className='vault-ring-enhanced vault-ring-enhanced-1' />
                    <div className='vault-ring-enhanced vault-ring-enhanced-2' />
                    <div className='vault-ring-enhanced vault-ring-enhanced-3' />
                  </div>

                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className={`money-stream-enhanced stream-enhanced-${i}`} />
                  ))}
                </div>

                <div className='absolute bottom-8 left-8 right-8 flex justify-between items-end'>
                  <div className='text-left glass-morphism px-4 py-3 rounded-xl border border-cyan-500/20'>
                    <div className='text-xs text-slate-400 mb-1 font-mono'>STREAM RATE</div>
                    <div className='text-2xl font-bold text-white' style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                      $0.012<span className='text-cyan-400'>/sec</span>
                    </div>
                  </div>
                  <div className='text-center glass-morphism px-6 py-3 rounded-xl border border-amber-500/30'>
                    <div
                      className='text-6xl font-bold bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent mb-1 animate-pulse'
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      8.5%
                    </div>
                    <div className='text-xs text-emerald-400 font-semibold font-mono'>RWA YIELD APY</div>
                  </div>
                  <div className='text-right glass-morphism px-4 py-3 rounded-xl border border-emerald-500/20'>
                    <div className='text-xs text-slate-400 mb-1 font-mono'>ACTIVE STREAMS</div>
                    <div className='text-2xl font-bold text-white' style={{ fontFamily: 'var(--font-display)' }}>
                      1,<span className='text-emerald-400'>247</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce'>
        <div className='w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center pt-2'>
          <div className='w-1.5 h-2 bg-slate-600 rounded-full scroll-indicator' />
        </div>
      </div>
    </section>
  );
}

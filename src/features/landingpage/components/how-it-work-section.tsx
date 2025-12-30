export default function HowItWorkSection() {
  return (
    <section id='how-it-works' className='py-32 relative'>
      <div className='container mx-auto px-6'>
        <div className='text-center mb-20'>
          <h2 className='text-5xl font-bold text-white mb-4'>How It Works</h2>
          <p className='text-xl text-slate-400'>Simple, transparent, and powerful</p>
        </div>

        <div className='max-w-5xl mx-auto space-y-16'>
          <div className='flex items-center gap-12 step-item'>
            <div className='flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center text-3xl font-bold text-slate-950 shadow-xl shadow-cyan-500/30'>
              1
            </div>
            <div className='flex-1 p-8 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-xl'>
              <h3 className='text-2xl font-bold text-white mb-3'>Connect Your Wallet</h3>
              <p className='text-slate-400 leading-relaxed'>
                Link your Web3 wallet (MetaMask, WalletConnect, etc.) in seconds. Your wallet, your control.
              </p>
            </div>
          </div>

          <div className='flex items-center gap-12 step-item'>
            <div className='flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-3xl font-bold text-slate-950 shadow-xl shadow-emerald-500/30'>
              2
            </div>
            <div className='flex-1 p-8 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-xl'>
              <h3 className='text-2xl font-bold text-white mb-3'>Set Up Payment Stream</h3>
              <p className='text-slate-400 leading-relaxed'>
                Employers create continuous payment streams. Define recipient, amount, and duration. Funds flow
                automatically.
              </p>
            </div>
          </div>

          <div className='flex items-center gap-12 step-item'>
            <div className='flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-3xl font-bold text-slate-950 shadow-xl shadow-amber-500/30'>
              3
            </div>
            <div className='flex-1 p-8 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-xl'>
              <h3 className='text-2xl font-bold text-white mb-3'>Earn & Withdraw Anytime</h3>
              <p className='text-slate-400 leading-relaxed'>
                Watch your balance grow in real-time. Earn yield on idle funds. Claim your earnings whenever you need
                them.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

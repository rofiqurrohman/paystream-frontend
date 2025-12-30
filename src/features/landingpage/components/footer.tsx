import { Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className='border-t border-slate-800 py-12 relative'>
      <div className='container mx-auto px-6'>
        <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
          <div className='flex items-center gap-2'>
            <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 via-emerald-500 to-amber-500 flex items-center justify-center'>
              <Zap className='w-5 h-5 text-slate-950' />
            </div>
            <span className='text-lg font-bold text-white'>PayDrip</span>
          </div>
          <p className='text-slate-500 text-sm'>© 2025 PayDrip. Revolutionizing payroll with Web3 technology.</p>
          <div className='flex gap-6'>
            <a href='#' className='text-slate-400 hover:text-white transition-colors'>
              Twitter
            </a>
            <a href='#' className='text-slate-400 hover:text-white transition-colors'>
              Discord
            </a>
            <a href='#' className='text-slate-400 hover:text-white transition-colors'>
              Docs
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

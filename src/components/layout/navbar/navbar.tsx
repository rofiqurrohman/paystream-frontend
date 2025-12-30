'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/dist/client/components/navigation';

export default function Navbar() {
  const router = useRouter();

  return (
    <nav
      className='fixed top-4 left-1/2 -translate-x-1/2 
                w-[90%] max-w-4xl 
                bg-white/5
                backdrop-blur-sm
                border border-white/20 
                rounded-xl px-6 py-3 shadow-xl z-50 flex justify-between items-center'
    >
      <div className='text-white font-bold text-lg'>PayDrip</div>
      <div className='flex items-center gap-6'>
        <a href='#features' className='text-white text-sm hover:text-cyan-400 transition-colors'>
          Features
        </a>
        <a href='#how-it-works' className='text-white text-sm hover:text-cyan-400 transition-colors'>
          How It Works
        </a>
        <a href='#raw-bond-vaults' className='text-white text-sm hover:text-cyan-400 transition-colors'>
          RAW Bond Vaults
        </a>

        {/* onClick={() => window.open('https://app.PayDrip.xyz', '_blank')} */}
        <Button
          className='rounded-lg cursor-pointer bg-linear-to-br to-blue-400 from-cyan-400 drop-shadow-[0_0_5px_rgba(0,255,255,0.5)]'
          onClick={() => router.push('/app')}
        >
          <span className='text-black'>Launch App</span>
        </Button>
      </div>
    </nav>
  );
}

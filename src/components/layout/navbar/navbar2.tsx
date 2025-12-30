'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/dist/client/components/navigation';
import { Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Navbar2() {
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);

  const handleScroll = () => {
    console.log('scroll : ', window.scrollY);

    const offset = window.scrollY;
    if (offset >= 20) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      //   window.removeEventListener('scroll', handleScroll);
      window.addEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    // <nav
    //   className={`w-full sticky top-0 z-1  py-5 px-20 flex justify-between items-center  transition-all duration-300`}
    // >
    <nav
      className='fixed top-4 left-1/2 -translate-x-1/2 
                w-[90%] max-w-6xl  
                bg-white/5
                backdrop-blur-sm
                border border-white/20 
                rounded-xl px-6 py-3 shadow-xl z-50 flex justify-between items-center transition-all duration-300'
    >
      <div className='flex items-center gap-2'>
        <div className='w-10 h-10 rounded-lg bg-linear-to-br from-cyan-500 via-emerald-500 to-amber-500 flex items-center justify-center'>
          <Zap className='w-6 h-6 text-slate-950' />
        </div>
        <span className='text-2xl font-bold text-white'>PayDrip</span>
      </div>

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
      </div>
      <Button
        onClick={() => router.push('/dashboard')}
        className='bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-semibold cursor-pointer'
      >
        Launch App
      </Button>
    </nav>
  );
}

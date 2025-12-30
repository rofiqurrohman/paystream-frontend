'use client';

import Navbar from '@/components/layout/navbar/navbar';

import { Button } from '@/components/ui/button';
import { BackgroundBeams } from '@/components/ui/background-beams';
import { useRouter } from 'next/dist/client/components/navigation';

export default function App() {
  const router = useRouter();

  return (
    // <div className='w-full min-h-screen bg-neutral-950 relative flex flex-col items-center justify-center'>
    <div className='bg-slate-950 absolute inset-0 -z-10 h-full w-full flex flex-col items-center justify-center px-5 py-24 '>
      <BackgroundBeams />
      <Navbar />
      <div className='max-w-2xl mx-auto p-4'>
        {/* <h1 className='relative z-10 text-lg md:text-5xl  bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600  text-center font-sans font-bold'> */}
        <h1
          className='text-5xl text-center font-bold text-transparent bg-clip-text 
               bg-linear-to-b from-blue-400 to-cyan-400
               drop-shadow-[0_0_3px_rgba(0,255,255,0.5)]'
        >
          Unlock Your Salary. Stream Pay, Automate Yield with Real-World Bonds.
        </h1>
        <p></p>
        <p className='text-neutral-300 max-w-lg mx-auto my-2 text-sm text-center relative z-10'>
          Get paid every second, not every month. Your idle income automatically streams into secure, tokenized
          Government & Corporate Bond vaults for continuous compound growth.
        </p>

        <div className='flex items-center gap-5 justify-center mt-6'>
          <Button
            className='rounded-full cursor-pointer bg-linear-to-br to-blue-400 from-cyan-400 drop-shadow-[0_0_5px_rgba(0,255,255,0.5)]'
            onClick={() => router.push('/app')}
          >
            <span className='text-black'>Start Pay Streaming</span>
          </Button>

          <Button variant='outline' className='rounded-full cursor-pointer z-1 bg-white/10 hover:bg-white/5 '>
            <span className='text-white'>View Bound Vaults</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

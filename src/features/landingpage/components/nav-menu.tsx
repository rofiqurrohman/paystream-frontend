import { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import Image from 'next/image';
import PaydripLogo from '@/assets/paydrip-logo.png';

export default function NavMenu() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50 shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className='container mx-auto px-8 py-4'>
        <div className='flex justify-between items-center'>
          <div className='flex items-center gap-8'>
            <div className='flex items-center gap-3 '>
              <div className='w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-emerald-500 to-amber-500 flex items-center justify-center logo-pulse overflow-hidden'>
                {/* <Zap className='w-6 h-6 text-slate-950' /> */}
                <Image src={PaydripLogo} alt='Logo' className='object-cover' />
              </div>
              <span className='text-2xl font-bold text-white'>PayDrip</span>
            </div>
            {/* separator */}
            <div
              className='w-px h-6 '
              style={{
                background:
                  'linear-gradient(rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.2) 50%, rgba(255, 255, 255, 0) 100%)',
              }}
            />
            <div className='hidden md:flex items-center gap-8'>
              <a href='#features' className='text-slate-300 hover:text-white transition-colors'>
                Features
              </a>
              <a href='#how-it-works' className='text-slate-300 hover:text-white transition-colors'>
                How It Works
              </a>
              <a href='#security' className='text-slate-300 hover:text-white transition-colors'>
                Security
              </a>
            </div>
          </div>
          <div className='flex gap-3'>
            {/* <Link
              href='/recipient'
              className={buttonVariants({
                variant: 'ghost',
                className: 'text-slate-300 hover:text-white hover:bg-slate-800',
              })}
            >
              Receive
            </Link> */}
            <Link
              href='/app'
              className={buttonVariants({
                className:
                  'bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-slate-950 font-semibold',
              })}
            >
              Launch App
            </Link>
            {/* <Button
                variant='ghost'
                onClick={() => onNavigate('recipient')}
                className='text-slate-300 hover:text-white hover:bg-slate-800'
              >
                Receive
              </Button>
              <Button
                onClick={() => onNavigate('sender')}
                className='bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-slate-950 font-semibold'
              >
                Launch App
              </Button> */}
          </div>
        </div>
      </div>
    </nav>
  );
}

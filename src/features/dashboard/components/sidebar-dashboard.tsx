import { Home, LogOut, Settings, User, Zap } from 'lucide-react';
// import { useRouter } from 'next/router';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/dist/client/components/navigation';
import Image from 'next/image';
import PaydripLogo from '@/assets/paydrip-logo.png';

export default function Sidebar() {
  const router = useRouter();
  const [activeNav, setActiveNav] = useState('home');

  const navItems = [
    { id: 'home', icon: Home, label: 'Dashboard' },
    { id: 'recipient', icon: User, label: 'Receive', push: true },
    // { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className='w-64 border-r border-slate-800 bg-slate-950/50 backdrop-blur-xl p-6 flex flex-col'>
      <div className='flex items-center gap-2 mb-12'>
        <div className='w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 via-emerald-500 to-amber-500 flex items-center justify-center logo-pulse'>
          {/* <Zap className='w-6 h-6 text-slate-950' /> */}
          <Image src={PaydripLogo} alt='Logo' className='object-cover' />
        </div>
        <span className='text-xl font-bold text-white'>PayDrip</span>
      </div>

      <nav className='space-y-2 flex-1'>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => (item.push ? router.push(`app/${item.id}`) : setActiveNav(item.id))}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer ${
              activeNav === item.id
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <item.icon className='w-5 h-5' />
            <span className='font-medium'>{item.label}</span>
          </button>
        ))}
      </nav>

      <button
        onClick={() => router.push('/')}
        className='flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white transition-colors cursor-pointer'
      >
        <LogOut className='w-5 h-5' />
        <span className='font-medium'>Back to Home</span>
      </button>
    </aside>
  );
}

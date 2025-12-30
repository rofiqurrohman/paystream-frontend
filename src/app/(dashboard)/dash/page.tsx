'use client';

import { ConnectButton } from '@/components/shared/wallet/connect-button';
import { WalletInfo } from '@/components/shared/wallet/wallet-info';
import { ChainSwitcher } from '@/components/shared/wallet/chain-switcher';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { useAccount } from 'wagmi';
import { erc4626Abi, erc20Abi, formatUnits, parseUnits, type Address } from 'viem';
import { useConnection, useReadContract, useWriteContract, useWaitForTransactionReceipt, useDisconnect } from 'wagmi';
import { USDC_MOCK_ADDRESS, IDRX_MOCK_ADDRESS, VAULT_ADDRESS } from '@/lib/constants';
import { usdcMockAbi, idrxMockAbi } from '@/lib/mock-abi';

export default function Home() {
  const { address, isConnected } = useConnection();
  const { disconnect } = useDisconnect();

  const { data: userWalletBalance, refetch: refetchWalletBalance } = useReadContract({
    abi: idrxMockAbi,
    address: IDRX_MOCK_ADDRESS,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });

  return (
    <div className='min-h-screen bg-gradient-to-b from-background to-muted'>
      {/* Header */}
      <header className='border-b'>
        <div className='container mx-auto px-4 py-4 flex justify-between items-center'>
          <h1 className='text-2xl font-bold'>PayDrip</h1>
          <div className='flex gap-2 items-center'>
            {isConnected && <ChainSwitcher />}
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className='container mx-auto px-4 py-8'>
        <div className='max-w-4xl mx-auto space-y-8'>
          {/* Hero Section */}
          <div className='text-center space-y-4'>
            <h2 className='text-4xl font-bold tracking-tight'>Welcome to PayDrip</h2>
            <p className='text-xl text-muted-foreground'>
              A web3 payroll application to manage and stream employee salaries using blockchain technology.
            </p>
          </div>

          {/* Wallet Info */}
          {isConnected ? (
            <div className='grid md:grid-cols-2 gap-6'>
              <WalletInfo />

              {/* Example Contract Interaction */}
              <Card>
                <CardHeader>
                  <CardTitle>Contract Interaction</CardTitle>
                </CardHeader>
                <CardContent className='space-y-4'>
                  <div>
                    <p className='text-sm font-medium'>Current Value</p>
                    <p className='text-2xl font-bold'>
                      {userWalletBalance !== undefined
                        ? `${Number(formatUnits(userWalletBalance as bigint, 18)).toFixed(2)} IDRX`
                        : 'Loading...'}
                    </p>
                  </div>

                  {/* <Button onClick={handleSetValue} disabled={isPending} className='w-full'>
                    {isPending ? 'Processing...' : 'Set Value to 100'}
                  </Button> */}
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className='text-center'>
              <p className='text-muted-foreground'>Please connect your wallet to interact with the application.</p>
            </div>
          )}

          {/* Features Grid */}
          {/* <div className='grid md:grid-cols-3 gap-6 mt-12'>
            <FeatureCard title='🔗 Multi-Chain' description='Support untuk Ethereum, Polygon, Arbitrum, dan lainnya' />
            <FeatureCard title='⚡ Fast & Modern' description='Next.js 15 dengan App Router dan Server Components' />
            <FeatureCard title='🎨 Beautiful UI' description='shadcn/ui components dengan Tailwind CSS' />
            <FeatureCard title='💾 Smart Caching' description='TanStack Query untuk optimal data fetching' />
            <FeatureCard title='🔐 Secure' description='Best practices untuk Web3 security' />
            <FeatureCard title='📱 Responsive' description='Mobile-first design yang sempurna' />
          </div> */}
        </div>
      </main>

      {/* Footer */}
      {/* <footer className='border-t mt-20'>
        <div className='container mx-auto px-4 py-6 text-center text-sm text-muted-foreground'>
          Built with ❤️ using Next.js, wagmi, and RainbowKit
        </div>
      </footer> */}
    </div>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg'>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className='text-sm text-muted-foreground'>{description}</p>
      </CardContent>
    </Card>
  );
}
